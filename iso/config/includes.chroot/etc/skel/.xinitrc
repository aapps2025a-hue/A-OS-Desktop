#!/bin/sh

xset s off
xset -dpms
xset s noblank
xsetroot -solid '#050607'

# User autostart hooks are not executed implicitly by the kiosk session.
openbox &
rm -f /tmp/aos-browser-ready

until curl --silent --fail http://127.0.0.1:5000/ >/dev/null; do
  sleep 0.1
done

echo "AOS_LOCAL_SERVER_READY"

(
  attempt=0
  while [ "$attempt" -lt 30 ]; do
    # Internet health must not depend on the A-OS update site being available.
    if curl --silent --fail --max-time 5 https://connectivitycheck.gstatic.com/generate_204 >/dev/null; then
      echo "AOS_NETWORK_ONLINE"
      exit 0
    fi
    attempt=$((attempt + 1))
    sleep 2
  done
  echo "AOS_NETWORK_OFFLINE"
) &

(
  while [ ! -f /tmp/aos-browser-ready ]; do
    sleep 0.25
  done
  echo "AOS_BROWSER_HTML_READY"
) &

chromium_gpu_flags=""
if cat \
  /sys/class/dmi/id/product_name \
  /sys/class/dmi/id/sys_vendor \
  /sys/class/dmi/id/board_vendor \
  2>/dev/null | grep -Eqi 'qemu|kvm'; then
  chromium_gpu_flags="--disable-gpu"
fi

while true; do
  chromium \
    $chromium_gpu_flags \
    --kiosk \
    --start-fullscreen \
    --app="http://127.0.0.1:5000/a-os.html?aosLiveIso=1" \
    --no-first-run \
    --no-default-browser-check \
    --noerrdialogs \
    --disable-logging \
    --log-level=3 \
    --disable-crash-reporter \
    --disable-domain-reliability \
    --disable-session-crashed-bubble \
    --disable-infobars \
    --disable-prompt-on-repost \
    --disable-search-engine-choice-screen \
    --disable-dev-shm-usage \
    --disable-translate \
    --disable-component-update \
    --disable-breakpad \
    --disable-features=Translate,MediaRouter,ChromeWhatsNewUI,SidePanelPinning,OptimizationHints \
    --no-service-autorun \
    --autoplay-policy=no-user-gesture-required \
    --password-store=basic \
    --restore-last-session \
    --user-data-dir=/var/lib/aos/browser-profile \
    --disk-cache-dir=/var/lib/aos/browser-cache \
    >/dev/null 2>&1
  sleep 1
done
