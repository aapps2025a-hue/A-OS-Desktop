(() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e2) {
      throw err = [e2], e2;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // <define:AOS_BUNDLED_IMAGES>
  var define_AOS_BUNDLED_IMAGES_default;
  var init_define_AOS_BUNDLED_IMAGES = __esm({
    "<define:AOS_BUNDLED_IMAGES>"() {
      define_AOS_BUNDLED_IMAGES_default = ["icons/0 battery  Charging.png", "icons/0 battery.png", "icons/38.png", "icons/Advanced Terminal.png", "icons/AI Services (Hidden App).png", "icons/aos.png", "icons/App Uploader.svg", "icons/Arrow Left.png", "icons/Arrow Right.png", "icons/Arrow Up.png", "icons/Battery.png", "icons/Browser.png", "icons/Bug.png", "icons/Bugged.png", "icons/Calculator Gloss.png", "icons/Calculator Gradient.png", "icons/Calculator.png", "icons/Camera.png", "icons/Clock.png", "icons/Cloud.png", "icons/CMD Runner.svg", "icons/Code.png", "icons/Company.png", "icons/Cross.png", "icons/cse.png", "icons/css.png", "icons/Dead A Screen (bsod but das).png", "icons/Downloads.png", "icons/Draw.png", "icons/Error.png", "icons/Family Device.png", "icons/FileDrop.svg", "icons/Files.png", "icons/Full Battery  Charging.png", "icons/Full Battery.png", "icons/Half Battery Charging.png", "icons/Half Battery.png", "icons/html.png", "icons/Image.png", "icons/Images.png", "icons/Internet.png", "icons/ISO.png", "icons/js.png", "icons/Keyboard.svg", "icons/Less.png", "icons/lock.png", "icons/Low Battery Charging.png", "icons/Low Battery.png", "icons/Lucky.png", "icons/Media Files.png", "icons/Money.png", "icons/More.png", "icons/Mostly Full Battery (2).png", "icons/Mostly Full Battery.png", "icons/Music.png", "icons/Notes.png", "icons/Organization.png", "icons/OS Logo.png", "icons/PC.png", "icons/Profile.png", "icons/Reboot.png", "icons/Record.png", "icons/sad.png", "icons/Safe.png", "icons/Screenshot.svg", "icons/Search.svg", "icons/Security Shield Assistant.png", "icons/Security Shield.png", "icons/Settings.png", "icons/Shutdown.png", "icons/splash.png", "icons/STAR.png", "icons/Success.png", "icons/System.png", "icons/Terminal.png", "icons/terminalcmd.png", "icons/Text Editor.png", "icons/This PC.png", "icons/Tick.png", "icons/tma.png", "icons/Trash.png", "icons/Unnamed app.png", "icons/UnSafe.png", "icons/Video.png", "icons/Weather.png", "icons/zip.png", "backgrounds/A-OS 1.0 (A-OS Flower).gif", "backgrounds/A-OS Liquid Blue.png", "backgrounds/A-OS Liquid Green.png", "backgrounds/A-OS Liquid Logo.png", "backgrounds/A-OS Liquid Orange.png", "backgrounds/A-OS Liquid Purple.png", "backgrounds/A-OS Liquid Red.png", "backgrounds/A-OS, it is it.gif", "backgrounds/AI Remix.png", "backgrounds/AI.png", "backgrounds/Aqua A (Default).png", "backgrounds/Aqua A (No A).png", "backgrounds/Aqua A (Remix).png", "backgrounds/Blackish Blue.png", "backgrounds/Dark Blue.png", "backgrounds/Default A.gif", "backgrounds/Family Home.png", "backgrounds/Faro.jpg", "backgrounds/Flowers.png", "backgrounds/Leafs.png", "backgrounds/Light Blue.png", "backgrounds/Orange Shapes.png", "backgrounds/Porto.png", "backgrounds/Portugual.png", "backgrounds/Rain.png", "backgrounds/Rainy Day.png", "backgrounds/Scotland.png", "backgrounds/Sun.png", "backgrounds/Sunny Day.png", "os/A-OS Boot.gif", "os/A-OS-Boot.gif", "os/SERVER.gif", "os/splash-no-text.gif", "os/splash.gif", "pets/pixel-penguin/idle.jpg", "pets/pixel-penguin/run.gif", "pets/pixel-penguin/sleep.gif", "pets/pixel-penguin/thinking.gif"];
    }
  });

  // node_modules/@zip.js/zip.js/lib/core/constants.js
  var MAX_32_BITS, MAX_16_BITS, MAX_8_BITS, COMPRESSION_METHOD_DEFLATE, COMPRESSION_METHOD_DEFLATE_64, COMPRESSION_METHOD_STORE, COMPRESSION_METHOD_AES, LOCAL_FILE_HEADER_SIGNATURE, SPLIT_ZIP_FILE_SIGNATURE, TEMPORARY_SPLIT_ZIP_FILE_SIGNATURE, DATA_DESCRIPTOR_RECORD_SIGNATURE, ARCHIVE_EXTRA_DATA_SIGNATURE, DIGITAL_SIGNATURE_RECORD_SIGNATURE, CENTRAL_FILE_HEADER_SIGNATURE, END_OF_CENTRAL_DIR_SIGNATURE, ZIP64_END_OF_CENTRAL_DIR_SIGNATURE, ZIP64_END_OF_CENTRAL_DIR_LOCATOR_SIGNATURE, CENTRAL_FILE_HEADER_LENGTH, END_OF_CENTRAL_DIR_LENGTH, ZIP64_END_OF_CENTRAL_DIR_LOCATOR_LENGTH, ZIP64_END_OF_CENTRAL_DIR_LENGTH, ZIP64_END_OF_CENTRAL_DIR_TOTAL_LENGTH, DATA_DESCRIPTOR_RECORD_LENGTH, DATA_DESCRIPTOR_RECORD_ZIP_64_LENGTH, DATA_DESCRIPTOR_RECORD_SIGNATURE_LENGTH, SPLIT_ZIP_FILE_SIGNATURE_LENGTH, EXTRAFIELD_TYPE_ZIP64, EXTRAFIELD_TYPE_AES, EXTRAFIELD_TYPE_NTFS, EXTRAFIELD_TYPE_NTFS_TAG1, EXTRAFIELD_TYPE_EXTENDED_TIMESTAMP, EXTRAFIELD_TYPE_UNICODE_PATH, EXTRAFIELD_TYPE_UNICODE_COMMENT, EXTRAFIELD_TYPE_USDZ, EXTRAFIELD_TYPE_INFOZIP, EXTRAFIELD_TYPE_UNIX, EXTRAFIELD_TYPE_UNIX_TYPE1, EXTRAFIELD_TYPE_PKWARE_UNIX, BITFLAG_ENCRYPTED, BITFLAG_LEVEL, BITFLAG_LEVEL_MAX_MASK, BITFLAG_LEVEL_FAST_MASK, BITFLAG_LEVEL_SUPER_FAST_MASK, BITFLAG_DATA_DESCRIPTOR, BITFLAG_COMPRESSED_PATCHED_DATA, BITFLAG_STRONG_ENCRYPTION, BITFLAG_LANG_ENCODING_FLAG, BITFLAG_MASKED_LOCAL_HEADERS, FILE_ATTR_MSDOS_DIR_MASK, FILE_ATTR_MSDOS_READONLY_MASK, FILE_ATTR_MSDOS_HIDDEN_MASK, FILE_ATTR_MSDOS_SYSTEM_MASK, FILE_ATTR_MSDOS_ARCHIVE_MASK, FILE_ATTR_UNIX_TYPE_MASK, FILE_ATTR_UNIX_TYPE_DIR, FILE_ATTR_UNIX_TYPE_SYMLINK, FILE_ATTR_UNIX_TYPE_FILE, FILE_ATTR_UNIX_EXECUTABLE_MASK, FILE_ATTR_UNIX_DEFAULT_MASK, FILE_ATTR_UNIX_SETUID_MASK, FILE_ATTR_UNIX_SETGID_MASK, FILE_ATTR_UNIX_STICKY_MASK, VERSION_STORE, VERSION_DEFLATE, VERSION_ZIP64, VERSION_AES, VERSION_MADE_BY_MSDOS, VERSION_MADE_BY_UNIX, DIRECTORY_SIGNATURE, HEADER_SIZE, HEADER_OFFSET_VERSION, HEADER_OFFSET_SIGNATURE, HEADER_OFFSET_COMPRESSED_SIZE, HEADER_OFFSET_UNCOMPRESSED_SIZE, HEADER_OFFSET_FILENAME_LENGTH, HEADER_OFFSET_EXTRAFIELD_LENGTH, LOCAL_HEADER_COMMON_OFFSET, MAX_DATE, MIN_DATE, UNDEFINED_VALUE, INFINITY_VALUE, ERR_LOCAL_FILE_HEADER_NOT_FOUND, ERR_OVERLAPPING_ENTRY, ERR_EXTRAFIELD_ZIP64_NOT_FOUND, ERR_UNSUPPORTED_ENCRYPTION, UNDEFINED_TYPE, FUNCTION_TYPE, OBJECT_TYPE, STRING_TYPE, NUMBER_TYPE, BOOLEAN_TYPE, EMPTY_UINT8_ARRAY, SYMBOL_ASYNC_DISPOSE, GET_LOCAL_METADATA, PARENT_DIRECTORY_REGEXP, DOTS_AND_SPACES_REGEXP, DRIVE_LETTER_REGEXP;
  var init_constants = __esm({
    "node_modules/@zip.js/zip.js/lib/core/constants.js"() {
      init_define_AOS_BUNDLED_IMAGES();
      MAX_32_BITS = 4294967295;
      MAX_16_BITS = 65535;
      MAX_8_BITS = 255;
      COMPRESSION_METHOD_DEFLATE = 8;
      COMPRESSION_METHOD_DEFLATE_64 = 9;
      COMPRESSION_METHOD_STORE = 0;
      COMPRESSION_METHOD_AES = 99;
      LOCAL_FILE_HEADER_SIGNATURE = 67324752;
      SPLIT_ZIP_FILE_SIGNATURE = 134695760;
      TEMPORARY_SPLIT_ZIP_FILE_SIGNATURE = 808471376;
      DATA_DESCRIPTOR_RECORD_SIGNATURE = SPLIT_ZIP_FILE_SIGNATURE;
      ARCHIVE_EXTRA_DATA_SIGNATURE = 134630224;
      DIGITAL_SIGNATURE_RECORD_SIGNATURE = 84233040;
      CENTRAL_FILE_HEADER_SIGNATURE = 33639248;
      END_OF_CENTRAL_DIR_SIGNATURE = 101010256;
      ZIP64_END_OF_CENTRAL_DIR_SIGNATURE = 101075792;
      ZIP64_END_OF_CENTRAL_DIR_LOCATOR_SIGNATURE = 117853008;
      CENTRAL_FILE_HEADER_LENGTH = 46;
      END_OF_CENTRAL_DIR_LENGTH = 22;
      ZIP64_END_OF_CENTRAL_DIR_LOCATOR_LENGTH = 20;
      ZIP64_END_OF_CENTRAL_DIR_LENGTH = 56;
      ZIP64_END_OF_CENTRAL_DIR_TOTAL_LENGTH = END_OF_CENTRAL_DIR_LENGTH + ZIP64_END_OF_CENTRAL_DIR_LOCATOR_LENGTH + ZIP64_END_OF_CENTRAL_DIR_LENGTH;
      DATA_DESCRIPTOR_RECORD_LENGTH = 12;
      DATA_DESCRIPTOR_RECORD_ZIP_64_LENGTH = 20;
      DATA_DESCRIPTOR_RECORD_SIGNATURE_LENGTH = 4;
      SPLIT_ZIP_FILE_SIGNATURE_LENGTH = 4;
      EXTRAFIELD_TYPE_ZIP64 = 1;
      EXTRAFIELD_TYPE_AES = 39169;
      EXTRAFIELD_TYPE_NTFS = 10;
      EXTRAFIELD_TYPE_NTFS_TAG1 = 1;
      EXTRAFIELD_TYPE_EXTENDED_TIMESTAMP = 21589;
      EXTRAFIELD_TYPE_UNICODE_PATH = 28789;
      EXTRAFIELD_TYPE_UNICODE_COMMENT = 25461;
      EXTRAFIELD_TYPE_USDZ = 6534;
      EXTRAFIELD_TYPE_INFOZIP = 30837;
      EXTRAFIELD_TYPE_UNIX = 30805;
      EXTRAFIELD_TYPE_UNIX_TYPE1 = 22613;
      EXTRAFIELD_TYPE_PKWARE_UNIX = 13;
      BITFLAG_ENCRYPTED = 1;
      BITFLAG_LEVEL = 6;
      BITFLAG_LEVEL_MAX_MASK = 2;
      BITFLAG_LEVEL_FAST_MASK = 4;
      BITFLAG_LEVEL_SUPER_FAST_MASK = 6;
      BITFLAG_DATA_DESCRIPTOR = 8;
      BITFLAG_COMPRESSED_PATCHED_DATA = 32;
      BITFLAG_STRONG_ENCRYPTION = 64;
      BITFLAG_LANG_ENCODING_FLAG = 2048;
      BITFLAG_MASKED_LOCAL_HEADERS = 8192;
      FILE_ATTR_MSDOS_DIR_MASK = 16;
      FILE_ATTR_MSDOS_READONLY_MASK = 1;
      FILE_ATTR_MSDOS_HIDDEN_MASK = 2;
      FILE_ATTR_MSDOS_SYSTEM_MASK = 4;
      FILE_ATTR_MSDOS_ARCHIVE_MASK = 32;
      FILE_ATTR_UNIX_TYPE_MASK = 61440;
      FILE_ATTR_UNIX_TYPE_DIR = 16384;
      FILE_ATTR_UNIX_TYPE_SYMLINK = 40960;
      FILE_ATTR_UNIX_TYPE_FILE = 32768;
      FILE_ATTR_UNIX_EXECUTABLE_MASK = 73;
      FILE_ATTR_UNIX_DEFAULT_MASK = 420;
      FILE_ATTR_UNIX_SETUID_MASK = 2048;
      FILE_ATTR_UNIX_SETGID_MASK = 1024;
      FILE_ATTR_UNIX_STICKY_MASK = 512;
      VERSION_STORE = 10;
      VERSION_DEFLATE = 20;
      VERSION_ZIP64 = 45;
      VERSION_AES = 51;
      VERSION_MADE_BY_MSDOS = 20;
      VERSION_MADE_BY_UNIX = 768;
      DIRECTORY_SIGNATURE = "/";
      HEADER_SIZE = 30;
      HEADER_OFFSET_VERSION = 0;
      HEADER_OFFSET_SIGNATURE = 10;
      HEADER_OFFSET_COMPRESSED_SIZE = 14;
      HEADER_OFFSET_UNCOMPRESSED_SIZE = 18;
      HEADER_OFFSET_FILENAME_LENGTH = 22;
      HEADER_OFFSET_EXTRAFIELD_LENGTH = 24;
      LOCAL_HEADER_COMMON_OFFSET = 4;
      MAX_DATE = new Date(2107, 11, 31, 23, 59, 58);
      MIN_DATE = new Date(1980, 0, 1);
      UNDEFINED_VALUE = void 0;
      INFINITY_VALUE = Infinity;
      ERR_LOCAL_FILE_HEADER_NOT_FOUND = "Local file header not found";
      ERR_OVERLAPPING_ENTRY = "Overlapping entry found";
      ERR_EXTRAFIELD_ZIP64_NOT_FOUND = "Zip64 extra field not found";
      ERR_UNSUPPORTED_ENCRYPTION = "Encryption method not supported";
      UNDEFINED_TYPE = "undefined";
      FUNCTION_TYPE = "function";
      OBJECT_TYPE = "object";
      STRING_TYPE = "string";
      NUMBER_TYPE = "number";
      BOOLEAN_TYPE = "boolean";
      EMPTY_UINT8_ARRAY = new Uint8Array();
      SYMBOL_ASYNC_DISPOSE = Symbol.asyncDispose || /* @__PURE__ */ Symbol();
      GET_LOCAL_METADATA = /* @__PURE__ */ Symbol();
      PARENT_DIRECTORY_REGEXP = /(^|[\\/])\.\.([\\/]|$)/;
      DOTS_AND_SPACES_REGEXP = /^[. ]*$/;
      DRIVE_LETTER_REGEXP = /^[a-zA-Z]:/;
    }
  });

  // node_modules/@zip.js/zip.js/lib/core/options.js
  function checkFunctionOption(value) {
    if (value && typeof value != FUNCTION_TYPE) {
      throw new Error(ERR_INVALID_FUNCTION_OPTION);
    }
    return value;
  }
  function checkReaderOptionsObject(readerOptions) {
    if (readerOptions && (typeof readerOptions != OBJECT_TYPE || Array.isArray(readerOptions))) {
      throw new Error(ERR_INVALID_READER_OPTIONS);
    }
    return readerOptions;
  }
  function checkSignalOption(signal) {
    if (signal && (typeof signal.addEventListener != FUNCTION_TYPE || typeof signal.aborted != BOOLEAN_TYPE || !signal.aborted && typeof signal.removeEventListener != FUNCTION_TYPE)) {
      throw new Error(ERR_INVALID_SIGNAL);
    }
    return signal || UNDEFINED_VALUE;
  }
  function throwIfAborted(signal) {
    if (signal && signal.aborted) {
      throw signal.reason === UNDEFINED_VALUE ? new DOMException(ERR_ABORTED, ABORT_ERROR_NAME) : signal.reason;
    }
  }
  function checkPasswordOption(password, rawPassword) {
    if (password && typeof password != STRING_TYPE || rawPassword && !(rawPassword instanceof Uint8Array)) {
      throw new Error(ERR_INVALID_PASSWORD_TYPE);
    }
  }
  function checkPassThroughOption(passThrough) {
    if (passThrough !== UNDEFINED_VALUE && typeof passThrough != BOOLEAN_TYPE && passThrough !== PASS_THROUGH_COMPRESSED) {
      throw new Error(ERR_INVALID_PASS_THROUGH_VALUE);
    }
    return passThrough;
  }
  function checkInteger(value, maxValue, errorMessage) {
    if (!Number.isInteger(value) || value < 0 || value > maxValue) {
      throw new Error(errorMessage);
    }
  }
  function checkIntegerOption(value, maxValue, errorMessage) {
    if (value !== UNDEFINED_VALUE) {
      checkInteger(value, maxValue, errorMessage);
    }
  }
  function toNumber(value) {
    return typeof value == STRING_TYPE && value.trim() ? Number(value) : value;
  }
  var OPTION_FILENAME_ENCODING, OPTION_COMMENT_ENCODING, OPTION_DECODE_TEXT, OPTION_EXTRACT_PREPENDED_DATA, OPTION_EXTRACT_APPENDED_DATA, OPTION_PASSWORD, OPTION_RAW_PASSWORD, OPTION_PASS_THROUGH, OPTION_SIGNAL, OPTION_CHECK_PASSWORD_ONLY, OPTION_CHECK_OVERLAPPING_ENTRY_ONLY, OPTION_CHECK_OVERLAPPING_ENTRY, OPTION_CHECK_AMBIGUITY, OPTION_CHECK_LOCAL_DIRECTORY, OPTION_CHECK_LOCAL_FILENAME, OPTION_CHECK_SIGNATURE, OPTION_CHECK_CRC32, OPTION_CHECK_AUTHENTICATION_CODE, OPTION_USE_WEB_WORKERS, OPTION_USE_COMPRESSION_STREAM, OPTION_PREVENT_CLOSE, OPTION_ENCRYPTION_STRENGTH, OPTION_EXTENDED_TIMESTAMP, OPTION_NTFS_TIMESTAMP, OPTION_KEEP_ORDER, OPTION_LEVEL, OPTION_BUFFERED_WRITE, OPTION_CREATE_TEMP_STREAM, OPTION_DATA_DESCRIPTOR_SIGNATURE, OPTION_USE_UNICODE_FILE_NAMES, OPTION_DATA_DESCRIPTOR, OPTION_SUPPORT_ZIP64_SPLIT_FILE, OPTION_ENCODE_TEXT, OPTION_OFFSET, OPTION_USDZ, OPTION_UNIX_EXTRA_FIELD_TYPE, OPTION_LOCAL_EXTRA_FIELD, OPTION_CENTRAL_EXTRA_FIELD, OPTION_STRICTNESS, OPTION_FILENAME_VALIDATION, OPTION_NORMALIZE_FILENAME, OPTION_MAX_APPENDED_DATA_SIZE, OPTION_DECRYPT_CENTRAL_DIRECTORY, OPTION_SIGN_CENTRAL_DIRECTORY, OPTION_ENTRY, TEXT_TYPE_FILENAME, TEXT_TYPE_COMMENT, STRICTNESS_STRICT, STRICTNESS_BALANCED, STRICTNESS_TOLERANT, PASS_THROUGH_COMPRESSED, ERR_INVALID_FUNCTION_OPTION, ERR_INVALID_SIGNAL, ERR_INVALID_PASSWORD_TYPE, ERR_INVALID_PASS_THROUGH_VALUE, ERR_INVALID_READER_OPTIONS, ERR_ABORTED, ABORT_ERROR_NAME;
  var init_options = __esm({
    "node_modules/@zip.js/zip.js/lib/core/options.js"() {
      init_define_AOS_BUNDLED_IMAGES();
      init_constants();
      OPTION_FILENAME_ENCODING = "filenameEncoding";
      OPTION_COMMENT_ENCODING = "commentEncoding";
      OPTION_DECODE_TEXT = "decodeText";
      OPTION_EXTRACT_PREPENDED_DATA = "extractPrependedData";
      OPTION_EXTRACT_APPENDED_DATA = "extractAppendedData";
      OPTION_PASSWORD = "password";
      OPTION_RAW_PASSWORD = "rawPassword";
      OPTION_PASS_THROUGH = "passThrough";
      OPTION_SIGNAL = "signal";
      OPTION_CHECK_PASSWORD_ONLY = "checkPasswordOnly";
      OPTION_CHECK_OVERLAPPING_ENTRY_ONLY = "checkOverlappingEntryOnly";
      OPTION_CHECK_OVERLAPPING_ENTRY = "checkOverlappingEntry";
      OPTION_CHECK_AMBIGUITY = "checkAmbiguity";
      OPTION_CHECK_LOCAL_DIRECTORY = "checkLocalDirectory";
      OPTION_CHECK_LOCAL_FILENAME = "checkLocalFilename";
      OPTION_CHECK_SIGNATURE = "checkSignature";
      OPTION_CHECK_CRC32 = "checkCrc32";
      OPTION_CHECK_AUTHENTICATION_CODE = "checkAuthenticationCode";
      OPTION_USE_WEB_WORKERS = "useWebWorkers";
      OPTION_USE_COMPRESSION_STREAM = "useCompressionStream";
      OPTION_PREVENT_CLOSE = "preventClose";
      OPTION_ENCRYPTION_STRENGTH = "encryptionStrength";
      OPTION_EXTENDED_TIMESTAMP = "extendedTimestamp";
      OPTION_NTFS_TIMESTAMP = "ntfsTimestamp";
      OPTION_KEEP_ORDER = "keepOrder";
      OPTION_LEVEL = "level";
      OPTION_BUFFERED_WRITE = "bufferedWrite";
      OPTION_CREATE_TEMP_STREAM = "createTempStream";
      OPTION_DATA_DESCRIPTOR_SIGNATURE = "dataDescriptorSignature";
      OPTION_USE_UNICODE_FILE_NAMES = "useUnicodeFileNames";
      OPTION_DATA_DESCRIPTOR = "dataDescriptor";
      OPTION_SUPPORT_ZIP64_SPLIT_FILE = "supportZip64SplitFile";
      OPTION_ENCODE_TEXT = "encodeText";
      OPTION_OFFSET = "offset";
      OPTION_USDZ = "usdz";
      OPTION_UNIX_EXTRA_FIELD_TYPE = "unixExtraFieldType";
      OPTION_LOCAL_EXTRA_FIELD = "localExtraField";
      OPTION_CENTRAL_EXTRA_FIELD = "centralExtraField";
      OPTION_STRICTNESS = "strictness";
      OPTION_FILENAME_VALIDATION = "filenameValidation";
      OPTION_NORMALIZE_FILENAME = "normalizeFilename";
      OPTION_MAX_APPENDED_DATA_SIZE = "maxAppendedDataSize";
      OPTION_DECRYPT_CENTRAL_DIRECTORY = "decryptCentralDirectory";
      OPTION_SIGN_CENTRAL_DIRECTORY = "signCentralDirectory";
      OPTION_ENTRY = "entry";
      TEXT_TYPE_FILENAME = "filename";
      TEXT_TYPE_COMMENT = "comment";
      STRICTNESS_STRICT = "strict";
      STRICTNESS_BALANCED = "balanced";
      STRICTNESS_TOLERANT = "tolerant";
      PASS_THROUGH_COMPRESSED = "compressed";
      ERR_INVALID_FUNCTION_OPTION = "Invalid option (must be a function)";
      ERR_INVALID_SIGNAL = "Invalid signal (must be an AbortSignal instance)";
      ERR_INVALID_PASSWORD_TYPE = "Invalid password (password must be a string, rawPassword must be a Uint8Array)";
      ERR_INVALID_PASS_THROUGH_VALUE = "Invalid passThrough option (must be a boolean or 'compressed')";
      ERR_INVALID_READER_OPTIONS = "Invalid readerOptions (must be an object)";
      ERR_ABORTED = "The operation was aborted";
      ABORT_ERROR_NAME = "AbortError";
    }
  });

  // node_modules/@zip.js/zip.js/lib/core/configuration.js
  function getConfiguration() {
    return config;
  }
  function getChunkSize(config2) {
    return normalizeChunkSize(config2.chunkSize);
  }
  function normalizeChunkSize(chunkSize) {
    chunkSize = toNumber(chunkSize);
    return Number.isInteger(chunkSize) && chunkSize >= MINIMUM_PROPERTY_VALUE ? Math.max(chunkSize, MINIMUM_CHUNK_SIZE) : DEFAULT_CHUNK_SIZE;
  }
  function checkConfiguration(configuration) {
    const checkedConfiguration = {};
    for (const propertyName of CONFIGURABLE_PROPERTY_NAMES) {
      const propertyValue = configuration[propertyName];
      if (propertyValue !== UNDEFINED_VALUE) {
        checkedConfiguration[propertyName] = checkPropertyValue(propertyName, propertyValue);
      }
    }
    return checkedConfiguration;
  }
  function checkPropertyValue(propertyName, propertyValue) {
    if (NUMBER_PROPERTY_NAMES.includes(propertyName)) {
      propertyValue = toNumber(propertyValue);
      if (propertyName == PROPERTY_NAME_MAX_WORKERS && (!Number.isInteger(propertyValue) || propertyValue < MINIMUM_PROPERTY_VALUE)) {
        throw new Error(ERR_INVALID_MAX_WORKERS);
      }
    } else if (FUNCTION_PROPERTY_NAMES.includes(propertyName)) {
      checkFunctionOption(propertyValue);
    } else if (propertyName == PROPERTY_NAME_BASE_URI) {
      if (propertyValue && typeof propertyValue != STRING_TYPE) {
        throw new Error(ERR_INVALID_BASE_URI);
      }
    } else if (URI_PROPERTY_NAMES.includes(propertyName)) {
      if (propertyValue && typeof propertyValue != STRING_TYPE && typeof propertyValue != FUNCTION_TYPE) {
        throw new Error(ERR_INVALID_URI);
      }
    }
    return propertyValue;
  }
  function normalizeConfiguration(configuration) {
    configuration = configuration || {};
    const { CompressionStreamZlib, DecompressionStreamZlib } = configuration;
    if (CompressionStreamZlib === UNDEFINED_VALUE && DecompressionStreamZlib === UNDEFINED_VALUE) {
      return configuration;
    }
    const normalizedConfiguration = Object.assign({}, configuration);
    if (normalizedConfiguration.CompressionStreamFallback === UNDEFINED_VALUE) {
      normalizedConfiguration.CompressionStreamFallback = CompressionStreamZlib;
    }
    if (normalizedConfiguration.DecompressionStreamFallback === UNDEFINED_VALUE) {
      normalizedConfiguration.DecompressionStreamFallback = DecompressionStreamZlib;
    }
    return normalizedConfiguration;
  }
  function setDefaultConfiguration(configuration) {
    const checkedConfiguration = checkConfiguration(normalizeConfiguration(configuration));
    Object.assign(DEFAULT_CONFIGURATION, checkedConfiguration);
    Object.assign(config, checkedConfiguration);
  }
  var DEFAULT_CHUNK_SIZE, MINIMUM_CHUNK_SIZE, MINIMUM_PROPERTY_VALUE, ERR_INVALID_MAX_WORKERS, ERR_INVALID_BASE_URI, ERR_INVALID_URI, maxWorkers, DEFAULT_CONFIGURATION, PROPERTY_NAME_MAX_WORKERS, PROPERTY_NAME_BASE_URI, URI_PROPERTY_NAMES, BOOLEAN_PROPERTY_NAMES, NUMBER_PROPERTY_NAMES, FUNCTION_PROPERTY_NAMES, CONFIGURABLE_PROPERTY_NAMES, config;
  var init_configuration = __esm({
    "node_modules/@zip.js/zip.js/lib/core/configuration.js"() {
      init_define_AOS_BUNDLED_IMAGES();
      init_constants();
      init_options();
      DEFAULT_CHUNK_SIZE = 256 * 1024;
      MINIMUM_CHUNK_SIZE = 64;
      MINIMUM_PROPERTY_VALUE = 1;
      ERR_INVALID_MAX_WORKERS = "Invalid maxWorkers (must be an integer greater than 0)";
      ERR_INVALID_BASE_URI = "Invalid baseURI (must be a string)";
      ERR_INVALID_URI = "Invalid URI (must be a string or a function returning a string)";
      maxWorkers = 2;
      try {
        if (typeof navigator != UNDEFINED_TYPE && navigator.hardwareConcurrency) {
          maxWorkers = navigator.hardwareConcurrency;
        }
      } catch {
      }
      DEFAULT_CONFIGURATION = {
        workerURI: "./core/web-worker-wasm.js",
        wasmURI: "./core/streams/zlib-wasm/zlib-streams.wasm",
        chunkSize: DEFAULT_CHUNK_SIZE,
        maxWorkers,
        terminateWorkerTimeout: 5e3,
        workerStarvationTimeout: 5e3,
        workerStartupTimeout: 5e3,
        useWebWorkers: true,
        useCompressionStream: true,
        CompressionStream: typeof CompressionStream != UNDEFINED_TYPE && CompressionStream,
        DecompressionStream: typeof DecompressionStream != UNDEFINED_TYPE && DecompressionStream
      };
      PROPERTY_NAME_MAX_WORKERS = "maxWorkers";
      PROPERTY_NAME_BASE_URI = "baseURI";
      URI_PROPERTY_NAMES = [
        "wasmURI",
        "workerURI"
      ];
      BOOLEAN_PROPERTY_NAMES = [
        "useCompressionStream",
        "useWebWorkers"
      ];
      NUMBER_PROPERTY_NAMES = [
        "chunkSize",
        PROPERTY_NAME_MAX_WORKERS,
        "terminateWorkerTimeout",
        "workerStarvationTimeout",
        "workerStartupTimeout"
      ];
      FUNCTION_PROPERTY_NAMES = [
        "createWorker",
        "CompressionStream",
        "DecompressionStream",
        "CompressionStreamFallback",
        "DecompressionStreamFallback"
      ];
      CONFIGURABLE_PROPERTY_NAMES = [
        PROPERTY_NAME_BASE_URI,
        ...URI_PROPERTY_NAMES,
        ...BOOLEAN_PROPERTY_NAMES,
        ...NUMBER_PROPERTY_NAMES,
        ...FUNCTION_PROPERTY_NAMES
      ];
      config = { ...DEFAULT_CONFIGURATION };
    }
  });

  // node_modules/@zip.js/zip.js/lib/core/util/array.js
  function concat(first, second) {
    const result = new Uint8Array(first.length + second.length);
    result.set(first);
    result.set(second, first.length);
    return result;
  }
  function toExactUint8Array(array) {
    return array.byteOffset || array.byteLength != array.buffer.byteLength ? new Uint8Array(array) : array;
  }
  function getDataView(array) {
    return new DataView(array.buffer, array.byteOffset, array.byteLength);
  }
  var init_array = __esm({
    "node_modules/@zip.js/zip.js/lib/core/util/array.js"() {
      init_define_AOS_BUNDLED_IMAGES();
    }
  });

  // node_modules/@zip.js/zip.js/lib/core/util/error.js
  function isErrorObject(error) {
    return Boolean(error) && typeof error == "object";
  }
  var init_error = __esm({
    "node_modules/@zip.js/zip.js/lib/core/util/error.js"() {
      init_define_AOS_BUNDLED_IMAGES();
    }
  });

  // node_modules/@zip.js/zip.js/lib/core/streams/codecs/crc32.js
  var T, T0, T1, T2, T3, T4, T5, T6, T7, Crc32;
  var init_crc32 = __esm({
    "node_modules/@zip.js/zip.js/lib/core/streams/codecs/crc32.js"() {
      init_define_AOS_BUNDLED_IMAGES();
      T = [[], [], [], [], [], [], [], []];
      for (let n2 = 0; n2 < 256; n2++) {
        let t2 = n2;
        for (let j2 = 0; j2 < 8; j2++) {
          t2 = t2 & 1 ? t2 >>> 1 ^ 3988292384 : t2 >>> 1;
        }
        T[0][n2] = t2;
      }
      for (let n2 = 0; n2 < 256; n2++) {
        for (let k = 1; k < 8; k++) {
          const previous = T[k - 1][n2];
          T[k][n2] = previous >>> 8 ^ T[0][previous & 255];
        }
      }
      [T0, T1, T2, T3, T4, T5, T6, T7] = T;
      Crc32 = class {
        constructor(crc) {
          this.crc = crc || -1;
        }
        append(data) {
          let crc = this.crc | 0;
          const length = data.length | 0;
          let offset = 0;
          if (length >= 8 && data.buffer) {
            const view = new DataView(data.buffer, data.byteOffset, length);
            const end = length - 8;
            for (; offset <= end; offset += 8) {
              const a = crc ^ view.getInt32(offset, true);
              const b = view.getInt32(offset + 4, true);
              crc = T7[a & 255] ^ T6[a >>> 8 & 255] ^ T5[a >>> 16 & 255] ^ T4[a >>> 24 & 255] ^ T3[b & 255] ^ T2[b >>> 8 & 255] ^ T1[b >>> 16 & 255] ^ T0[b >>> 24 & 255];
            }
          }
          for (; offset < length; offset++) {
            crc = crc >>> 8 ^ T0[(crc ^ data[offset]) & 255];
          }
          this.crc = crc;
        }
        get() {
          return ~this.crc;
        }
      };
    }
  });

  // node_modules/@zip.js/zip.js/lib/core/streams/crc32-stream.js
  var Crc32Stream;
  var init_crc32_stream = __esm({
    "node_modules/@zip.js/zip.js/lib/core/streams/crc32-stream.js"() {
      init_define_AOS_BUNDLED_IMAGES();
      init_crc32();
      Crc32Stream = class extends TransformStream {
        constructor() {
          let stream;
          const crc32 = new Crc32();
          super({
            transform(chunk, controller) {
              crc32.append(chunk);
              controller.enqueue(chunk);
            },
            flush() {
              const value = new Uint8Array(4);
              const dataView = new DataView(value.buffer);
              dataView.setUint32(0, crc32.get());
              stream.value = value;
            }
          });
          stream = this;
        }
      };
    }
  });

  // node_modules/@zip.js/zip.js/lib/core/util/encode-text.js
  function encodeText(value) {
    if (typeof TextEncoder == UNDEFINED_TYPE) {
      value = unescape(encodeURIComponent(value));
      const result = new Uint8Array(value.length);
      for (let i2 = 0; i2 < result.length; i2++) {
        result[i2] = value.charCodeAt(i2);
      }
      return result;
    } else {
      return new TextEncoder().encode(value);
    }
  }
  var init_encode_text = __esm({
    "node_modules/@zip.js/zip.js/lib/core/util/encode-text.js"() {
      init_define_AOS_BUNDLED_IMAGES();
      init_constants();
    }
  });

  // node_modules/@zip.js/zip.js/lib/core/streams/codecs/aes-hmac-sha1.js
  function createEngine(key, authenticationKey) {
    initTables();
    const roundKeys = new Int32Array(ROUND_KEYS_LENGTH);
    const rounds = expandKey(key, roundKeys);
    const keystream = new Int32Array(BLOCK_LENGTH / 4);
    const hmac = createHmac(authenticationKey);
    let counter0 = 0;
    let counter1 = 0;
    let counter2 = 0;
    let counter3 = 0;
    return {
      process(data, decrypt2) {
        if (decrypt2) {
          hmac.update(data, 0, data.length);
        }
        encrypt2(data);
        if (!decrypt2) {
          hmac.update(data, 0, data.length);
        }
      },
      digest() {
        return hmac.digest();
      }
    };
    function encrypt2(data) {
      const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
      const length = data.length;
      let offset = 0;
      for (; offset + BLOCK_LENGTH <= length; offset += BLOCK_LENGTH) {
        nextKeystream();
        view.setInt32(offset, view.getInt32(offset) ^ keystream[0]);
        view.setInt32(offset + 4, view.getInt32(offset + 4) ^ keystream[1]);
        view.setInt32(offset + 8, view.getInt32(offset + 8) ^ keystream[2]);
        view.setInt32(offset + 12, view.getInt32(offset + 12) ^ keystream[3]);
      }
      if (offset < length) {
        nextKeystream();
        for (let indexByte = 0; offset < length; offset++, indexByte++) {
          data[offset] ^= keystream[indexByte >> 2] >>> 24 - 8 * (indexByte & 3);
        }
      }
    }
    function nextKeystream() {
      counter0 = counter0 + 1 | 0;
      if (!counter0) {
        counter1 = counter1 + 1 | 0;
        if (!counter1) {
          counter2 = counter2 + 1 | 0;
          if (!counter2) {
            counter3 = counter3 + 1 | 0;
          }
        }
      }
      let s0 = swapBytes(counter0) ^ roundKeys[0];
      let s1 = swapBytes(counter1) ^ roundKeys[1];
      let s2 = swapBytes(counter2) ^ roundKeys[2];
      let s3 = swapBytes(counter3) ^ roundKeys[3];
      let t0 = T02[s0 >>> 24] ^ T12[s1 >>> 16 & 255] ^ T22[s2 >>> 8 & 255] ^ T32[s3 & 255] ^ roundKeys[4];
      let t1 = T02[s1 >>> 24] ^ T12[s2 >>> 16 & 255] ^ T22[s3 >>> 8 & 255] ^ T32[s0 & 255] ^ roundKeys[5];
      let t2 = T02[s2 >>> 24] ^ T12[s3 >>> 16 & 255] ^ T22[s0 >>> 8 & 255] ^ T32[s1 & 255] ^ roundKeys[6];
      let t3 = T02[s3 >>> 24] ^ T12[s0 >>> 16 & 255] ^ T22[s1 >>> 8 & 255] ^ T32[s2 & 255] ^ roundKeys[7];
      s0 = T02[t0 >>> 24] ^ T12[t1 >>> 16 & 255] ^ T22[t2 >>> 8 & 255] ^ T32[t3 & 255] ^ roundKeys[8];
      s1 = T02[t1 >>> 24] ^ T12[t2 >>> 16 & 255] ^ T22[t3 >>> 8 & 255] ^ T32[t0 & 255] ^ roundKeys[9];
      s2 = T02[t2 >>> 24] ^ T12[t3 >>> 16 & 255] ^ T22[t0 >>> 8 & 255] ^ T32[t1 & 255] ^ roundKeys[10];
      s3 = T02[t3 >>> 24] ^ T12[t0 >>> 16 & 255] ^ T22[t1 >>> 8 & 255] ^ T32[t2 & 255] ^ roundKeys[11];
      t0 = T02[s0 >>> 24] ^ T12[s1 >>> 16 & 255] ^ T22[s2 >>> 8 & 255] ^ T32[s3 & 255] ^ roundKeys[12];
      t1 = T02[s1 >>> 24] ^ T12[s2 >>> 16 & 255] ^ T22[s3 >>> 8 & 255] ^ T32[s0 & 255] ^ roundKeys[13];
      t2 = T02[s2 >>> 24] ^ T12[s3 >>> 16 & 255] ^ T22[s0 >>> 8 & 255] ^ T32[s1 & 255] ^ roundKeys[14];
      t3 = T02[s3 >>> 24] ^ T12[s0 >>> 16 & 255] ^ T22[s1 >>> 8 & 255] ^ T32[s2 & 255] ^ roundKeys[15];
      s0 = T02[t0 >>> 24] ^ T12[t1 >>> 16 & 255] ^ T22[t2 >>> 8 & 255] ^ T32[t3 & 255] ^ roundKeys[16];
      s1 = T02[t1 >>> 24] ^ T12[t2 >>> 16 & 255] ^ T22[t3 >>> 8 & 255] ^ T32[t0 & 255] ^ roundKeys[17];
      s2 = T02[t2 >>> 24] ^ T12[t3 >>> 16 & 255] ^ T22[t0 >>> 8 & 255] ^ T32[t1 & 255] ^ roundKeys[18];
      s3 = T02[t3 >>> 24] ^ T12[t0 >>> 16 & 255] ^ T22[t1 >>> 8 & 255] ^ T32[t2 & 255] ^ roundKeys[19];
      t0 = T02[s0 >>> 24] ^ T12[s1 >>> 16 & 255] ^ T22[s2 >>> 8 & 255] ^ T32[s3 & 255] ^ roundKeys[20];
      t1 = T02[s1 >>> 24] ^ T12[s2 >>> 16 & 255] ^ T22[s3 >>> 8 & 255] ^ T32[s0 & 255] ^ roundKeys[21];
      t2 = T02[s2 >>> 24] ^ T12[s3 >>> 16 & 255] ^ T22[s0 >>> 8 & 255] ^ T32[s1 & 255] ^ roundKeys[22];
      t3 = T02[s3 >>> 24] ^ T12[s0 >>> 16 & 255] ^ T22[s1 >>> 8 & 255] ^ T32[s2 & 255] ^ roundKeys[23];
      s0 = T02[t0 >>> 24] ^ T12[t1 >>> 16 & 255] ^ T22[t2 >>> 8 & 255] ^ T32[t3 & 255] ^ roundKeys[24];
      s1 = T02[t1 >>> 24] ^ T12[t2 >>> 16 & 255] ^ T22[t3 >>> 8 & 255] ^ T32[t0 & 255] ^ roundKeys[25];
      s2 = T02[t2 >>> 24] ^ T12[t3 >>> 16 & 255] ^ T22[t0 >>> 8 & 255] ^ T32[t1 & 255] ^ roundKeys[26];
      s3 = T02[t3 >>> 24] ^ T12[t0 >>> 16 & 255] ^ T22[t1 >>> 8 & 255] ^ T32[t2 & 255] ^ roundKeys[27];
      t0 = T02[s0 >>> 24] ^ T12[s1 >>> 16 & 255] ^ T22[s2 >>> 8 & 255] ^ T32[s3 & 255] ^ roundKeys[28];
      t1 = T02[s1 >>> 24] ^ T12[s2 >>> 16 & 255] ^ T22[s3 >>> 8 & 255] ^ T32[s0 & 255] ^ roundKeys[29];
      t2 = T02[s2 >>> 24] ^ T12[s3 >>> 16 & 255] ^ T22[s0 >>> 8 & 255] ^ T32[s1 & 255] ^ roundKeys[30];
      t3 = T02[s3 >>> 24] ^ T12[s0 >>> 16 & 255] ^ T22[s1 >>> 8 & 255] ^ T32[s2 & 255] ^ roundKeys[31];
      s0 = T02[t0 >>> 24] ^ T12[t1 >>> 16 & 255] ^ T22[t2 >>> 8 & 255] ^ T32[t3 & 255] ^ roundKeys[32];
      s1 = T02[t1 >>> 24] ^ T12[t2 >>> 16 & 255] ^ T22[t3 >>> 8 & 255] ^ T32[t0 & 255] ^ roundKeys[33];
      s2 = T02[t2 >>> 24] ^ T12[t3 >>> 16 & 255] ^ T22[t0 >>> 8 & 255] ^ T32[t1 & 255] ^ roundKeys[34];
      s3 = T02[t3 >>> 24] ^ T12[t0 >>> 16 & 255] ^ T22[t1 >>> 8 & 255] ^ T32[t2 & 255] ^ roundKeys[35];
      t0 = T02[s0 >>> 24] ^ T12[s1 >>> 16 & 255] ^ T22[s2 >>> 8 & 255] ^ T32[s3 & 255] ^ roundKeys[36];
      t1 = T02[s1 >>> 24] ^ T12[s2 >>> 16 & 255] ^ T22[s3 >>> 8 & 255] ^ T32[s0 & 255] ^ roundKeys[37];
      t2 = T02[s2 >>> 24] ^ T12[s3 >>> 16 & 255] ^ T22[s0 >>> 8 & 255] ^ T32[s1 & 255] ^ roundKeys[38];
      t3 = T02[s3 >>> 24] ^ T12[s0 >>> 16 & 255] ^ T22[s1 >>> 8 & 255] ^ T32[s2 & 255] ^ roundKeys[39];
      let indexKey = 40;
      if (rounds > 10) {
        s0 = T02[t0 >>> 24] ^ T12[t1 >>> 16 & 255] ^ T22[t2 >>> 8 & 255] ^ T32[t3 & 255] ^ roundKeys[40];
        s1 = T02[t1 >>> 24] ^ T12[t2 >>> 16 & 255] ^ T22[t3 >>> 8 & 255] ^ T32[t0 & 255] ^ roundKeys[41];
        s2 = T02[t2 >>> 24] ^ T12[t3 >>> 16 & 255] ^ T22[t0 >>> 8 & 255] ^ T32[t1 & 255] ^ roundKeys[42];
        s3 = T02[t3 >>> 24] ^ T12[t0 >>> 16 & 255] ^ T22[t1 >>> 8 & 255] ^ T32[t2 & 255] ^ roundKeys[43];
        t0 = T02[s0 >>> 24] ^ T12[s1 >>> 16 & 255] ^ T22[s2 >>> 8 & 255] ^ T32[s3 & 255] ^ roundKeys[44];
        t1 = T02[s1 >>> 24] ^ T12[s2 >>> 16 & 255] ^ T22[s3 >>> 8 & 255] ^ T32[s0 & 255] ^ roundKeys[45];
        t2 = T02[s2 >>> 24] ^ T12[s3 >>> 16 & 255] ^ T22[s0 >>> 8 & 255] ^ T32[s1 & 255] ^ roundKeys[46];
        t3 = T02[s3 >>> 24] ^ T12[s0 >>> 16 & 255] ^ T22[s1 >>> 8 & 255] ^ T32[s2 & 255] ^ roundKeys[47];
        indexKey = 48;
      }
      if (rounds > 12) {
        s0 = T02[t0 >>> 24] ^ T12[t1 >>> 16 & 255] ^ T22[t2 >>> 8 & 255] ^ T32[t3 & 255] ^ roundKeys[48];
        s1 = T02[t1 >>> 24] ^ T12[t2 >>> 16 & 255] ^ T22[t3 >>> 8 & 255] ^ T32[t0 & 255] ^ roundKeys[49];
        s2 = T02[t2 >>> 24] ^ T12[t3 >>> 16 & 255] ^ T22[t0 >>> 8 & 255] ^ T32[t1 & 255] ^ roundKeys[50];
        s3 = T02[t3 >>> 24] ^ T12[t0 >>> 16 & 255] ^ T22[t1 >>> 8 & 255] ^ T32[t2 & 255] ^ roundKeys[51];
        t0 = T02[s0 >>> 24] ^ T12[s1 >>> 16 & 255] ^ T22[s2 >>> 8 & 255] ^ T32[s3 & 255] ^ roundKeys[52];
        t1 = T02[s1 >>> 24] ^ T12[s2 >>> 16 & 255] ^ T22[s3 >>> 8 & 255] ^ T32[s0 & 255] ^ roundKeys[53];
        t2 = T02[s2 >>> 24] ^ T12[s3 >>> 16 & 255] ^ T22[s0 >>> 8 & 255] ^ T32[s1 & 255] ^ roundKeys[54];
        t3 = T02[s3 >>> 24] ^ T12[s0 >>> 16 & 255] ^ T22[s1 >>> 8 & 255] ^ T32[s2 & 255] ^ roundKeys[55];
        indexKey = 56;
      }
      keystream[0] = (S_BOX[t0 >>> 24] << 24 | S_BOX[t1 >>> 16 & 255] << 16 | S_BOX[t2 >>> 8 & 255] << 8 | S_BOX[t3 & 255]) ^ roundKeys[indexKey];
      keystream[1] = (S_BOX[t1 >>> 24] << 24 | S_BOX[t2 >>> 16 & 255] << 16 | S_BOX[t3 >>> 8 & 255] << 8 | S_BOX[t0 & 255]) ^ roundKeys[indexKey + 1];
      keystream[2] = (S_BOX[t2 >>> 24] << 24 | S_BOX[t3 >>> 16 & 255] << 16 | S_BOX[t0 >>> 8 & 255] << 8 | S_BOX[t1 & 255]) ^ roundKeys[indexKey + 2];
      keystream[3] = (S_BOX[t3 >>> 24] << 24 | S_BOX[t0 >>> 16 & 255] << 16 | S_BOX[t1 >>> 8 & 255] << 8 | S_BOX[t2 & 255]) ^ roundKeys[indexKey + 3];
    }
  }
  function pbkdf2(password, salt, iterations, length) {
    const hmac = createHmac(password);
    const result = new Uint8Array(length);
    const block = new Uint8Array(salt.length + 4);
    const blockView = new DataView(block.buffer);
    block.set(salt);
    for (let indexBlock = 1, offset = 0; offset < length; indexBlock++, offset += SHA1_DIGEST_LENGTH) {
      blockView.setUint32(salt.length, indexBlock);
      hmac.update(block, 0, block.length);
      let previous = hmac.digest();
      const output = previous.slice();
      for (let iteration = 1; iteration < iterations; iteration++) {
        hmac.update(previous, 0, SHA1_DIGEST_LENGTH);
        previous = hmac.digest();
        for (let indexByte = 0; indexByte < SHA1_DIGEST_LENGTH; indexByte++) {
          output[indexByte] ^= previous[indexByte];
        }
      }
      result.set(output.subarray(0, Math.min(SHA1_DIGEST_LENGTH, length - offset)), offset);
    }
    return result;
  }
  function createHmac(key) {
    const sha1 = createSha1();
    const innerKey = new Uint8Array(SHA1_BLOCK_LENGTH);
    const outerKey = new Uint8Array(SHA1_BLOCK_LENGTH);
    if (key.length > SHA1_BLOCK_LENGTH) {
      sha1.update(key, 0, key.length);
      key = sha1.digest();
    }
    for (let indexByte = 0; indexByte < SHA1_BLOCK_LENGTH; indexByte++) {
      const keyByte = indexByte < key.length ? key[indexByte] : 0;
      innerKey[indexByte] = keyByte ^ HMAC_INNER_PADDING;
      outerKey[indexByte] = keyByte ^ HMAC_OUTER_PADDING;
    }
    sha1.update(innerKey, 0, SHA1_BLOCK_LENGTH);
    return {
      update(data, offset, length) {
        sha1.update(data, offset, length);
      },
      digest() {
        const innerDigest = sha1.digest();
        sha1.update(outerKey, 0, SHA1_BLOCK_LENGTH);
        sha1.update(innerDigest, 0, SHA1_DIGEST_LENGTH);
        const result = sha1.digest();
        sha1.update(innerKey, 0, SHA1_BLOCK_LENGTH);
        return result;
      }
    };
  }
  function createSha1() {
    const state = new Int32Array(SHA1_INITIAL_STATE);
    const schedule = new Int32Array(SHA1_SCHEDULE_LENGTH);
    const block = new Uint8Array(SHA1_BLOCK_LENGTH);
    const blockView = new DataView(block.buffer);
    const lengthBytes = new Uint8Array(8);
    let blockLength = 0;
    let totalLength = 0;
    return {
      update,
      digest
    };
    function update(data, offset, length) {
      const end = offset + length;
      totalLength += length;
      if (blockLength) {
        while (offset < end && blockLength < SHA1_BLOCK_LENGTH) {
          block[blockLength++] = data[offset++];
        }
        if (blockLength == SHA1_BLOCK_LENGTH) {
          compress(blockView, 0);
          blockLength = 0;
        }
      }
      if (offset + SHA1_BLOCK_LENGTH <= end) {
        const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
        for (; offset + SHA1_BLOCK_LENGTH <= end; offset += SHA1_BLOCK_LENGTH) {
          compress(view, offset);
        }
      }
      while (offset < end) {
        block[blockLength++] = data[offset++];
      }
    }
    function digest() {
      const bits = totalLength * 8;
      const high = Math.floor(bits / 4294967296);
      const low = bits >>> 0;
      update(SHA1_PADDING, 0, 1);
      while (blockLength != SHA1_LENGTH_OFFSET) {
        update(SHA1_ZERO, 0, 1);
      }
      lengthBytes[0] = high >>> 24;
      lengthBytes[1] = high >>> 16;
      lengthBytes[2] = high >>> 8;
      lengthBytes[3] = high;
      lengthBytes[4] = low >>> 24;
      lengthBytes[5] = low >>> 16;
      lengthBytes[6] = low >>> 8;
      lengthBytes[7] = low;
      update(lengthBytes, 0, 8);
      const result = new Uint8Array(SHA1_DIGEST_LENGTH);
      const resultView = new DataView(result.buffer);
      for (let indexWord = 0; indexWord < state.length; indexWord++) {
        resultView.setInt32(4 * indexWord, state[indexWord]);
      }
      state.set(SHA1_INITIAL_STATE);
      blockLength = 0;
      totalLength = 0;
      return result;
    }
    function compress(view, offset) {
      for (let index = 0; index < 16; index++) {
        schedule[index] = view.getInt32(offset + 4 * index);
      }
      let a = state[0];
      let b = state[1];
      let c2 = state[2];
      let d = state[3];
      let e2 = state[4];
      let t2;
      for (let index = 0; index < 15; index += 5) {
        e2 = (a << 5 | a >>> 27) + ((c2 ^ d) & b ^ d) + e2 + 1518500249 + schedule[index] | 0;
        b = b << 30 | b >>> 2;
        d = (e2 << 5 | e2 >>> 27) + ((b ^ c2) & a ^ c2) + d + 1518500249 + schedule[index + 1] | 0;
        a = a << 30 | a >>> 2;
        c2 = (d << 5 | d >>> 27) + ((a ^ b) & e2 ^ b) + c2 + 1518500249 + schedule[index + 2] | 0;
        e2 = e2 << 30 | e2 >>> 2;
        b = (c2 << 5 | c2 >>> 27) + ((e2 ^ a) & d ^ a) + b + 1518500249 + schedule[index + 3] | 0;
        d = d << 30 | d >>> 2;
        a = (b << 5 | b >>> 27) + ((d ^ e2) & c2 ^ e2) + a + 1518500249 + schedule[index + 4] | 0;
        c2 = c2 << 30 | c2 >>> 2;
      }
      e2 = (a << 5 | a >>> 27) + ((c2 ^ d) & b ^ d) + e2 + 1518500249 + schedule[15] | 0;
      b = b << 30 | b >>> 2;
      t2 = schedule[13] ^ schedule[8] ^ schedule[2] ^ schedule[0];
      t2 = t2 << 1 | t2 >>> 31;
      schedule[0] = t2;
      d = (e2 << 5 | e2 >>> 27) + ((b ^ c2) & a ^ c2) + d + 1518500249 + t2 | 0;
      a = a << 30 | a >>> 2;
      t2 = schedule[14] ^ schedule[9] ^ schedule[3] ^ schedule[1];
      t2 = t2 << 1 | t2 >>> 31;
      schedule[1] = t2;
      c2 = (d << 5 | d >>> 27) + ((a ^ b) & e2 ^ b) + c2 + 1518500249 + t2 | 0;
      e2 = e2 << 30 | e2 >>> 2;
      t2 = schedule[15] ^ schedule[10] ^ schedule[4] ^ schedule[2];
      t2 = t2 << 1 | t2 >>> 31;
      schedule[2] = t2;
      b = (c2 << 5 | c2 >>> 27) + ((e2 ^ a) & d ^ a) + b + 1518500249 + t2 | 0;
      d = d << 30 | d >>> 2;
      t2 = schedule[0] ^ schedule[11] ^ schedule[5] ^ schedule[3];
      t2 = t2 << 1 | t2 >>> 31;
      schedule[3] = t2;
      a = (b << 5 | b >>> 27) + ((d ^ e2) & c2 ^ e2) + a + 1518500249 + t2 | 0;
      c2 = c2 << 30 | c2 >>> 2;
      for (let index = 20; index < 40; index += 5) {
        t2 = schedule[index - 3 & 15] ^ schedule[index - 8 & 15] ^ schedule[index - 14 & 15] ^ schedule[index & 15];
        t2 = t2 << 1 | t2 >>> 31;
        schedule[index & 15] = t2;
        e2 = (a << 5 | a >>> 27) + (b ^ c2 ^ d) + e2 + 1859775393 + t2 | 0;
        b = b << 30 | b >>> 2;
        t2 = schedule[index - 2 & 15] ^ schedule[index - 7 & 15] ^ schedule[index - 13 & 15] ^ schedule[index + 1 & 15];
        t2 = t2 << 1 | t2 >>> 31;
        schedule[index + 1 & 15] = t2;
        d = (e2 << 5 | e2 >>> 27) + (a ^ b ^ c2) + d + 1859775393 + t2 | 0;
        a = a << 30 | a >>> 2;
        t2 = schedule[index - 1 & 15] ^ schedule[index - 6 & 15] ^ schedule[index - 12 & 15] ^ schedule[index + 2 & 15];
        t2 = t2 << 1 | t2 >>> 31;
        schedule[index + 2 & 15] = t2;
        c2 = (d << 5 | d >>> 27) + (e2 ^ a ^ b) + c2 + 1859775393 + t2 | 0;
        e2 = e2 << 30 | e2 >>> 2;
        t2 = schedule[index & 15] ^ schedule[index - 5 & 15] ^ schedule[index - 11 & 15] ^ schedule[index + 3 & 15];
        t2 = t2 << 1 | t2 >>> 31;
        schedule[index + 3 & 15] = t2;
        b = (c2 << 5 | c2 >>> 27) + (d ^ e2 ^ a) + b + 1859775393 + t2 | 0;
        d = d << 30 | d >>> 2;
        t2 = schedule[index + 1 & 15] ^ schedule[index - 4 & 15] ^ schedule[index - 10 & 15] ^ schedule[index + 4 & 15];
        t2 = t2 << 1 | t2 >>> 31;
        schedule[index + 4 & 15] = t2;
        a = (b << 5 | b >>> 27) + (c2 ^ d ^ e2) + a + 1859775393 + t2 | 0;
        c2 = c2 << 30 | c2 >>> 2;
      }
      for (let index = 40; index < 60; index += 5) {
        t2 = schedule[index - 3 & 15] ^ schedule[index - 8 & 15] ^ schedule[index - 14 & 15] ^ schedule[index & 15];
        t2 = t2 << 1 | t2 >>> 31;
        schedule[index & 15] = t2;
        e2 = (a << 5 | a >>> 27) + (b & c2 | (b | c2) & d) + e2 + 2400959708 + t2 | 0;
        b = b << 30 | b >>> 2;
        t2 = schedule[index - 2 & 15] ^ schedule[index - 7 & 15] ^ schedule[index - 13 & 15] ^ schedule[index + 1 & 15];
        t2 = t2 << 1 | t2 >>> 31;
        schedule[index + 1 & 15] = t2;
        d = (e2 << 5 | e2 >>> 27) + (a & b | (a | b) & c2) + d + 2400959708 + t2 | 0;
        a = a << 30 | a >>> 2;
        t2 = schedule[index - 1 & 15] ^ schedule[index - 6 & 15] ^ schedule[index - 12 & 15] ^ schedule[index + 2 & 15];
        t2 = t2 << 1 | t2 >>> 31;
        schedule[index + 2 & 15] = t2;
        c2 = (d << 5 | d >>> 27) + (e2 & a | (e2 | a) & b) + c2 + 2400959708 + t2 | 0;
        e2 = e2 << 30 | e2 >>> 2;
        t2 = schedule[index & 15] ^ schedule[index - 5 & 15] ^ schedule[index - 11 & 15] ^ schedule[index + 3 & 15];
        t2 = t2 << 1 | t2 >>> 31;
        schedule[index + 3 & 15] = t2;
        b = (c2 << 5 | c2 >>> 27) + (d & e2 | (d | e2) & a) + b + 2400959708 + t2 | 0;
        d = d << 30 | d >>> 2;
        t2 = schedule[index + 1 & 15] ^ schedule[index - 4 & 15] ^ schedule[index - 10 & 15] ^ schedule[index + 4 & 15];
        t2 = t2 << 1 | t2 >>> 31;
        schedule[index + 4 & 15] = t2;
        a = (b << 5 | b >>> 27) + (c2 & d | (c2 | d) & e2) + a + 2400959708 + t2 | 0;
        c2 = c2 << 30 | c2 >>> 2;
      }
      for (let index = 60; index < 80; index += 5) {
        t2 = schedule[index - 3 & 15] ^ schedule[index - 8 & 15] ^ schedule[index - 14 & 15] ^ schedule[index & 15];
        t2 = t2 << 1 | t2 >>> 31;
        schedule[index & 15] = t2;
        e2 = (a << 5 | a >>> 27) + (b ^ c2 ^ d) + e2 + 3395469782 + t2 | 0;
        b = b << 30 | b >>> 2;
        t2 = schedule[index - 2 & 15] ^ schedule[index - 7 & 15] ^ schedule[index - 13 & 15] ^ schedule[index + 1 & 15];
        t2 = t2 << 1 | t2 >>> 31;
        schedule[index + 1 & 15] = t2;
        d = (e2 << 5 | e2 >>> 27) + (a ^ b ^ c2) + d + 3395469782 + t2 | 0;
        a = a << 30 | a >>> 2;
        t2 = schedule[index - 1 & 15] ^ schedule[index - 6 & 15] ^ schedule[index - 12 & 15] ^ schedule[index + 2 & 15];
        t2 = t2 << 1 | t2 >>> 31;
        schedule[index + 2 & 15] = t2;
        c2 = (d << 5 | d >>> 27) + (e2 ^ a ^ b) + c2 + 3395469782 + t2 | 0;
        e2 = e2 << 30 | e2 >>> 2;
        t2 = schedule[index & 15] ^ schedule[index - 5 & 15] ^ schedule[index - 11 & 15] ^ schedule[index + 3 & 15];
        t2 = t2 << 1 | t2 >>> 31;
        schedule[index + 3 & 15] = t2;
        b = (c2 << 5 | c2 >>> 27) + (d ^ e2 ^ a) + b + 3395469782 + t2 | 0;
        d = d << 30 | d >>> 2;
        t2 = schedule[index + 1 & 15] ^ schedule[index - 4 & 15] ^ schedule[index - 10 & 15] ^ schedule[index + 4 & 15];
        t2 = t2 << 1 | t2 >>> 31;
        schedule[index + 4 & 15] = t2;
        a = (b << 5 | b >>> 27) + (c2 ^ d ^ e2) + a + 3395469782 + t2 | 0;
        c2 = c2 << 30 | c2 >>> 2;
      }
      state[0] = state[0] + a | 0;
      state[1] = state[1] + b | 0;
      state[2] = state[2] + c2 | 0;
      state[3] = state[3] + d | 0;
      state[4] = state[4] + e2 | 0;
    }
  }
  function initTables() {
    if (!tablesInitialized) {
      let p = 1;
      let q = 1;
      do {
        p = (p ^ p << 1 ^ (p & 128 ? 27 : 0)) & 255;
        q = (q ^ q << 1) & 255;
        q = (q ^ q << 2) & 255;
        q = (q ^ q << 4) & 255;
        if (q & 128) {
          q ^= 9;
        }
        S_BOX[p] = (q ^ (q << 1 | q >> 7) ^ (q << 2 | q >> 6) ^ (q << 3 | q >> 5) ^ (q << 4 | q >> 4) ^ 99) & 255;
      } while (p != 1);
      S_BOX[0] = 99;
      for (let index = 0; index < 256; index++) {
        const s = S_BOX[index];
        const s2 = multiplyByTwo(s);
        const t2 = s2 << 24 | s << 16 | s << 8 | s2 ^ s;
        T02[index] = t2;
        T12[index] = t2 >>> 8 | t2 << 24;
        T22[index] = t2 >>> 16 | t2 << 16;
        T32[index] = t2 >>> 24 | t2 << 8;
      }
      tablesInitialized = true;
    }
  }
  function expandKey(key, roundKeys) {
    const keyWords = key.length >> 2;
    const rounds = keyWords + 6;
    const total = 4 * (rounds + 1);
    let roundConstant = 1;
    for (let index = 0; index < keyWords; index++) {
      roundKeys[index] = key[4 * index] << 24 | key[4 * index + 1] << 16 | key[4 * index + 2] << 8 | key[4 * index + 3];
    }
    for (let index = keyWords; index < total; index++) {
      let word = roundKeys[index - 1];
      if (index % keyWords == 0) {
        word = substituteWord(word << 8 | word >>> 24) ^ roundConstant << 24;
        roundConstant = multiplyByTwo(roundConstant);
      } else if (keyWords > 6 && index % keyWords == 4) {
        word = substituteWord(word);
      }
      roundKeys[index] = roundKeys[index - keyWords] ^ word;
    }
    return rounds;
  }
  function substituteWord(word) {
    return S_BOX[word >>> 24] << 24 | S_BOX[word >>> 16 & 255] << 16 | S_BOX[word >>> 8 & 255] << 8 | S_BOX[word & 255];
  }
  function swapBytes(value) {
    return value << 24 | (value & 65280) << 8 | value >>> 8 & 65280 | value >>> 24;
  }
  function multiplyByTwo(value) {
    return (value << 1 ^ (value >> 7) * 27) & 255;
  }
  var BLOCK_LENGTH, ROUND_KEYS_LENGTH, SHA1_BLOCK_LENGTH, SHA1_DIGEST_LENGTH, SHA1_SCHEDULE_LENGTH, SHA1_LENGTH_OFFSET, SHA1_PADDING, SHA1_ZERO, SHA1_INITIAL_STATE, HMAC_INNER_PADDING, HMAC_OUTER_PADDING, S_BOX, T02, T12, T22, T32, tablesInitialized;
  var init_aes_hmac_sha1 = __esm({
    "node_modules/@zip.js/zip.js/lib/core/streams/codecs/aes-hmac-sha1.js"() {
      init_define_AOS_BUNDLED_IMAGES();
      BLOCK_LENGTH = 16;
      ROUND_KEYS_LENGTH = 60;
      SHA1_BLOCK_LENGTH = 64;
      SHA1_DIGEST_LENGTH = 20;
      SHA1_SCHEDULE_LENGTH = 16;
      SHA1_LENGTH_OFFSET = 56;
      SHA1_PADDING = new Uint8Array([128]);
      SHA1_ZERO = new Uint8Array(1);
      SHA1_INITIAL_STATE = new Int32Array([1732584193, 4023233417, 2562383102, 271733878, 3285377520]);
      HMAC_INNER_PADDING = 54;
      HMAC_OUTER_PADDING = 92;
      S_BOX = new Uint8Array(256);
      T02 = new Int32Array(256);
      T12 = new Int32Array(256);
      T22 = new Int32Array(256);
      T32 = new Int32Array(256);
      tablesInitialized = false;
    }
  });

  // node_modules/@zip.js/zip.js/lib/core/streams/common-crypto.js
  function getRandomValues(array) {
    if (GET_RANDOM_VALUES_SUPPORTED) {
      return crypto.getRandomValues(array);
    } else {
      throw new Error(ERR_UNSUPPORTED_CRYPTO_API);
    }
  }
  var GET_RANDOM_VALUES_SUPPORTED, ERR_INVALID_PASSWORD, ERR_INVALID_AUTHENTICATION_CODE, ERR_ABORT_CHECK_PASSWORD, ERR_UNSUPPORTED_CRYPTO_API;
  var init_common_crypto = __esm({
    "node_modules/@zip.js/zip.js/lib/core/streams/common-crypto.js"() {
      init_define_AOS_BUNDLED_IMAGES();
      init_constants();
      GET_RANDOM_VALUES_SUPPORTED = typeof crypto != UNDEFINED_TYPE && typeof crypto.getRandomValues == FUNCTION_TYPE;
      ERR_INVALID_PASSWORD = "Invalid password";
      ERR_INVALID_AUTHENTICATION_CODE = "Invalid authentication code";
      ERR_ABORT_CHECK_PASSWORD = "zipjs-abort-check-password";
      ERR_UNSUPPORTED_CRYPTO_API = "Crypto API not supported";
    }
  });

  // node_modules/@zip.js/zip.js/lib/core/streams/aes-crypto-stream.js
  function initAesCrypto(aesCrypto, password, rawPassword, encryptionStrength) {
    Object.assign(aesCrypto, {
      ready: new Promise((resolve) => aesCrypto.resolveReady = resolve),
      password: encodePassword(password, rawPassword),
      strength: encryptionStrength - 1,
      pendingInput: EMPTY_UINT8_ARRAY,
      discarded: false
    });
  }
  function setDisposingReadable(stream, aesCrypto) {
    const reader = stream.readable.getReader();
    const readable = new ReadableStream({
      async pull(controller) {
        try {
          const { value, done } = await reader.read();
          if (done) {
            controller.close();
          } else {
            controller.enqueue(value);
          }
        } catch (error) {
          disposeEngine(aesCrypto);
          reader.cancel(error).catch(() => {
          });
          throw error;
        }
      },
      cancel(reason) {
        disposeEngine(aesCrypto);
        return reader.cancel(reason);
      }
    });
    Object.defineProperty(stream, "readable", {
      get() {
        return readable;
      }
    });
  }
  function append(aesCrypto, input, output, paddingStart, paddingEnd, decrypt2) {
    const {
      engine,
      pendingInput
    } = aesCrypto;
    if (pendingInput.length) {
      input = concat(pendingInput, input);
    }
    const inputLength = input.length - paddingEnd;
    const alignedLength = inputLength - inputLength % BLOCK_LENGTH2;
    output = expand(output, paddingStart + alignedLength);
    if (alignedLength) {
      const chunk = subarray(output, paddingStart, paddingStart + alignedLength);
      chunk.set(subarray(input, 0, alignedLength));
      engine.process(chunk, decrypt2);
    }
    aesCrypto.pendingInput = subarray(input, alignedLength);
    return output;
  }
  async function createDecryptionKeys(decrypt2, strength, password, preamble) {
    const passwordVerificationKey = await createKeys(decrypt2, strength, password, subarray(preamble, 0, SALT_LENGTH[strength]));
    const passwordVerification = subarray(preamble, SALT_LENGTH[strength]);
    if (passwordVerificationKey[0] != passwordVerification[0] || passwordVerificationKey[1] != passwordVerification[1]) {
      disposeEngine(decrypt2);
      throw new Error(ERR_INVALID_PASSWORD);
    }
  }
  function disposeEngine(aesCrypto) {
    const { engine } = aesCrypto;
    aesCrypto.discarded = true;
    if (engine && engine.dispose) {
      engine.dispose();
    }
  }
  async function createEncryptionKeys(encrypt2, strength, password) {
    const salt = getRandomValues(new Uint8Array(SALT_LENGTH[strength]));
    const passwordVerification = await createKeys(encrypt2, strength, password, salt);
    return concat(salt, passwordVerification);
  }
  async function createKeys(aesCrypto, strength, password, salt) {
    aesCrypto.password = null;
    const keyLength = KEY_LENGTH[strength];
    const compositeKey = await deriveKey(password, salt, keyLength * 2 + PASSWORD_VERIFICATION_LENGTH);
    aesCrypto.engine = createEngine2(subarray(compositeKey, 0, keyLength), subarray(compositeKey, keyLength, keyLength * 2));
    if (aesCrypto.discarded) {
      disposeEngine(aesCrypto);
    }
    return subarray(compositeKey, keyLength * 2);
  }
  async function deriveKey(password, salt, length) {
    if (DERIVE_BITS_SUPPORTED) {
      try {
        const baseKey = await subtle.importKey(RAW_FORMAT, password, BASE_KEY_ALGORITHM, false, DERIVED_BITS_USAGE);
        return new Uint8Array(await subtle.deriveBits(Object.assign({ salt }, DERIVED_BITS_ALGORITHM), baseKey, length * 8));
      } catch {
        DERIVE_BITS_SUPPORTED = false;
      }
    }
    return pbkdf2(password, salt, PBKDF2_ITERATIONS, length);
  }
  function encodePassword(password, rawPassword) {
    if (rawPassword === UNDEFINED_VALUE) {
      return encodeText(password);
    } else {
      return rawPassword;
    }
  }
  function expand(inputArray, length) {
    if (length && length > inputArray.length) {
      const array = inputArray;
      inputArray = new Uint8Array(length);
      inputArray.set(array, 0);
    }
    return inputArray;
  }
  function subarray(array, begin, end) {
    return array.subarray(begin, end);
  }
  var BLOCK_LENGTH2, RAW_FORMAT, PBKDF2_ALGORITHM, HASH_ALGORITHM, HASH_FUNCTION, PBKDF2_ITERATIONS, BASE_KEY_ALGORITHM, DERIVED_BITS_ALGORITHM, DERIVED_BITS_USAGE, SALT_LENGTH, KEY_LENGTH, AUTHENTICATION_CODE_LENGTH, PASSWORD_VERIFICATION_LENGTH, CRYPTO_API_SUPPORTED, subtle, SUBTLE_API_SUPPORTED, DERIVE_BITS_SUPPORTED, createEngine2, AESDecryptionStream, AESEncryptionStream;
  var init_aes_crypto_stream = __esm({
    "node_modules/@zip.js/zip.js/lib/core/streams/aes-crypto-stream.js"() {
      init_define_AOS_BUNDLED_IMAGES();
      init_constants();
      init_encode_text();
      init_array();
      init_aes_hmac_sha1();
      init_common_crypto();
      BLOCK_LENGTH2 = 16;
      RAW_FORMAT = "raw";
      PBKDF2_ALGORITHM = { name: "PBKDF2" };
      HASH_ALGORITHM = { name: "HMAC" };
      HASH_FUNCTION = "SHA-1";
      PBKDF2_ITERATIONS = 1e3;
      BASE_KEY_ALGORITHM = Object.assign({ hash: HASH_ALGORITHM }, PBKDF2_ALGORITHM);
      DERIVED_BITS_ALGORITHM = Object.assign({ iterations: PBKDF2_ITERATIONS, hash: { name: HASH_FUNCTION } }, PBKDF2_ALGORITHM);
      DERIVED_BITS_USAGE = ["deriveBits"];
      SALT_LENGTH = [8, 12, 16];
      KEY_LENGTH = [16, 24, 32];
      AUTHENTICATION_CODE_LENGTH = 10;
      PASSWORD_VERIFICATION_LENGTH = 2;
      CRYPTO_API_SUPPORTED = typeof crypto != UNDEFINED_TYPE;
      subtle = CRYPTO_API_SUPPORTED && crypto.subtle;
      SUBTLE_API_SUPPORTED = CRYPTO_API_SUPPORTED && typeof subtle != UNDEFINED_TYPE;
      DERIVE_BITS_SUPPORTED = SUBTLE_API_SUPPORTED && typeof subtle.importKey == FUNCTION_TYPE && typeof subtle.deriveBits == FUNCTION_TYPE;
      createEngine2 = createEngine;
      AESDecryptionStream = class extends TransformStream {
        constructor({ password, rawPassword, encryptionStrength, checkPasswordOnly, checkAuthenticationCode = true }) {
          const aesCrypto = {};
          super({
            start() {
              initAesCrypto(aesCrypto, password, rawPassword, encryptionStrength);
            },
            async transform(chunk, controller) {
              const {
                password: password2,
                strength,
                resolveReady,
                ready
              } = aesCrypto;
              if (password2) {
                await createDecryptionKeys(aesCrypto, strength, password2, subarray(chunk, 0, SALT_LENGTH[strength] + PASSWORD_VERIFICATION_LENGTH));
                chunk = subarray(chunk, SALT_LENGTH[strength] + PASSWORD_VERIFICATION_LENGTH);
                if (checkPasswordOnly) {
                  disposeEngine(aesCrypto);
                  controller.error(new Error(ERR_ABORT_CHECK_PASSWORD));
                } else {
                  resolveReady();
                }
              } else {
                await ready;
              }
              if (aesCrypto.discarded) {
                return;
              }
              const output = new Uint8Array(chunk.length - AUTHENTICATION_CODE_LENGTH - (chunk.length - AUTHENTICATION_CODE_LENGTH) % BLOCK_LENGTH2);
              controller.enqueue(append(aesCrypto, chunk, output, 0, AUTHENTICATION_CODE_LENGTH, true));
            },
            async flush(controller) {
              const {
                engine,
                pendingInput,
                ready
              } = aesCrypto;
              if (engine) {
                await ready;
                if (aesCrypto.discarded) {
                  return;
                }
                const originalAuthenticationCode = subarray(pendingInput, pendingInput.length - AUTHENTICATION_CODE_LENGTH);
                const decryptedChunkArray = new Uint8Array(subarray(pendingInput, 0, pendingInput.length - AUTHENTICATION_CODE_LENGTH));
                engine.process(decryptedChunkArray, true);
                const authenticationCode = engine.digest();
                let invalidAuthenticationCode = pendingInput.length < AUTHENTICATION_CODE_LENGTH ? 1 : 0;
                for (let indexByte = 0; indexByte < AUTHENTICATION_CODE_LENGTH; indexByte++) {
                  invalidAuthenticationCode |= authenticationCode[indexByte] ^ originalAuthenticationCode[indexByte];
                }
                if (invalidAuthenticationCode && checkAuthenticationCode) {
                  controller.error(new Error(ERR_INVALID_AUTHENTICATION_CODE));
                  return;
                }
                controller.enqueue(decryptedChunkArray);
              }
            }
          });
          setDisposingReadable(this, aesCrypto);
        }
      };
      AESEncryptionStream = class extends TransformStream {
        constructor({ password, rawPassword, encryptionStrength }) {
          const aesCrypto = {};
          super({
            start() {
              initAesCrypto(aesCrypto, password, rawPassword, encryptionStrength);
            },
            async transform(chunk, controller) {
              const {
                password: password2,
                strength,
                resolveReady,
                ready
              } = aesCrypto;
              let preamble = EMPTY_UINT8_ARRAY;
              if (password2) {
                preamble = await createEncryptionKeys(aesCrypto, strength, password2);
                resolveReady();
              } else {
                await ready;
              }
              if (aesCrypto.discarded) {
                return;
              }
              const output = new Uint8Array(preamble.length + chunk.length - chunk.length % BLOCK_LENGTH2);
              output.set(preamble, 0);
              controller.enqueue(append(aesCrypto, chunk, output, preamble.length, 0, false));
            },
            async flush(controller) {
              let preamble = EMPTY_UINT8_ARRAY;
              if (aesCrypto.password) {
                preamble = await createEncryptionKeys(aesCrypto, aesCrypto.strength, aesCrypto.password);
                aesCrypto.resolveReady();
              }
              const {
                engine,
                pendingInput,
                ready
              } = aesCrypto;
              if (engine) {
                await ready;
                if (aesCrypto.discarded) {
                  return;
                }
                const encryptedChunkArray = new Uint8Array(pendingInput);
                engine.process(encryptedChunkArray, false);
                const authenticationCode = subarray(engine.digest(), 0, AUTHENTICATION_CODE_LENGTH);
                controller.enqueue(concat(preamble, concat(encryptedChunkArray, authenticationCode)));
              }
            }
          });
          setDisposingReadable(this, aesCrypto);
        }
      };
    }
  });

  // node_modules/@zip.js/zip.js/lib/core/streams/zip-crypto-stream.js
  function initZipCrypto(zipCrypto, password, rawPassword, passwordVerification) {
    Object.assign(zipCrypto, {
      password,
      rawPassword,
      passwordVerification
    });
    createKeys2(zipCrypto, rawPassword || encodeText(password));
  }
  function checkHeader(zipCrypto, header) {
    const decryptedHeader = decrypt(zipCrypto, header);
    return decryptedHeader[HEADER_LENGTH - 1] == zipCrypto.passwordVerification;
  }
  function checkLegacyHeader(zipCrypto, header, password) {
    createKeys2(zipCrypto, encodeLegacyPassword(password));
    return checkHeader(zipCrypto, header);
  }
  function encodeLegacyPassword(password) {
    const rawPassword = new Uint8Array(password.length);
    for (let index = 0; index < password.length; index++) {
      rawPassword[index] = password.charCodeAt(index);
    }
    return rawPassword;
  }
  function createEncryptedHeader(zipCrypto) {
    zipCrypto.password = zipCrypto.rawPassword = null;
    const header = getRandomValues(new Uint8Array(HEADER_LENGTH));
    header[HEADER_LENGTH - 1] = zipCrypto.passwordVerification;
    return encrypt(zipCrypto, header);
  }
  function decrypt(target, input) {
    const output = new Uint8Array(input.length);
    for (let index = 0; index < input.length; index++) {
      output[index] = getByte(target) ^ input[index];
      updateKeys(target, output[index]);
    }
    return output;
  }
  function encrypt(target, input) {
    const output = new Uint8Array(input.length);
    for (let index = 0; index < input.length; index++) {
      output[index] = getByte(target) ^ input[index];
      updateKeys(target, input[index]);
    }
    return output;
  }
  function createKeys2(target, rawPassword) {
    const cryptoKeys = [305419896, 591751049, 878082192];
    Object.assign(target, {
      cryptoKeys,
      crcKey0: new Crc32(cryptoKeys[0]),
      crcKey2: new Crc32(cryptoKeys[2])
    });
    for (let index = 0; index < rawPassword.length; index++) {
      updateKeys(target, rawPassword[index]);
    }
  }
  function updateKeys(target, byte) {
    let [, key1] = target.cryptoKeys;
    target.crcKey0.append([byte]);
    const key0 = ~target.crcKey0.get();
    key1 = getInt32(Math.imul(getInt32(key1 + getInt8(key0)), 134775813) + 1);
    target.crcKey2.append([key1 >>> 24]);
    const key2 = ~target.crcKey2.get();
    target.cryptoKeys = [key0, key1, key2];
  }
  function getByte(target) {
    const temp = target.cryptoKeys[2] | 2;
    return getInt8(Math.imul(temp, temp ^ 1) >>> 8);
  }
  function getInt8(number) {
    return number & 255;
  }
  function getInt32(number) {
    return number & 4294967295;
  }
  var HEADER_LENGTH, ZipCryptoDecryptionStream, ZipCryptoEncryptionStream;
  var init_zip_crypto_stream = __esm({
    "node_modules/@zip.js/zip.js/lib/core/streams/zip-crypto-stream.js"() {
      init_define_AOS_BUNDLED_IMAGES();
      init_crc32();
      init_common_crypto();
      init_encode_text();
      HEADER_LENGTH = 12;
      ZipCryptoDecryptionStream = class extends TransformStream {
        constructor({ password, rawPassword, passwordVerification, checkPasswordOnly }) {
          super({
            start() {
              initZipCrypto(this, password, rawPassword, passwordVerification);
            },
            transform(chunk, controller) {
              const zipCrypto = this;
              if (zipCrypto.password || zipCrypto.rawPassword) {
                const header = chunk.subarray(0, HEADER_LENGTH);
                zipCrypto.password = zipCrypto.rawPassword = null;
                if (!checkHeader(zipCrypto, header) && (rawPassword || !checkLegacyHeader(zipCrypto, header, password))) {
                  throw new Error(ERR_INVALID_PASSWORD);
                }
                chunk = chunk.subarray(HEADER_LENGTH);
              }
              if (checkPasswordOnly) {
                controller.error(new Error(ERR_ABORT_CHECK_PASSWORD));
              } else {
                controller.enqueue(decrypt(zipCrypto, chunk));
              }
            }
          });
        }
      };
      ZipCryptoEncryptionStream = class extends TransformStream {
        constructor({ password, rawPassword, passwordVerification }) {
          super({
            start() {
              initZipCrypto(this, password, rawPassword, passwordVerification);
            },
            transform(chunk, controller) {
              const zipCrypto = this;
              let output;
              let offset;
              if (zipCrypto.password || zipCrypto.rawPassword) {
                const header = createEncryptedHeader(zipCrypto);
                output = new Uint8Array(chunk.length + header.length);
                output.set(header, 0);
                offset = HEADER_LENGTH;
              } else {
                output = new Uint8Array(chunk.length);
                offset = 0;
              }
              output.set(encrypt(zipCrypto, chunk), offset);
              controller.enqueue(output);
            },
            flush(controller) {
              const zipCrypto = this;
              if (zipCrypto.password || zipCrypto.rawPassword) {
                controller.enqueue(createEncryptedHeader(zipCrypto));
              }
            }
          });
        }
      };
    }
  });

  // node_modules/@zip.js/zip.js/lib/core/util/compatible-streams.js
  function toCompatibleReadable(readable) {
    if (readable instanceof ReadableStream) {
      return readable;
    }
    const reader = readable.getReader();
    return new ReadableStream({
      async pull(controller) {
        try {
          const { value, done } = await reader.read();
          if (done) {
            controller.close();
          } else {
            controller.enqueue(value);
          }
        } catch (error) {
          reader.cancel(error).catch(() => {
          });
          throw error;
        }
      },
      cancel(reason) {
        return reader.cancel(reason);
      }
    });
  }
  function streamToBlob(readable, contentType) {
    readable = toCompatibleReadable(readable);
    const blobOptions = contentType ? { type: contentType } : {};
    if (responseSupportsGlobalReadable()) {
      return new Response(readable).blob().then((blob) => contentType ? new Blob([blob], blobOptions) : blob);
    }
    const chunks = [];
    return readable.pipeTo(new WritableStream({
      write(chunk) {
        chunks.push(chunk);
      }
    })).then(() => new Blob(chunks, blobOptions));
  }
  function responseSupportsGlobalReadable() {
    return typeof Blob.prototype.stream != FUNCTION_TYPE || new Blob([]).stream() instanceof ReadableStream;
  }
  function toCompatibleWritable(writable) {
    if (writable instanceof WritableStream) {
      return writable;
    }
    const writer = writable.getWriter();
    return new WritableStream({
      write(chunk) {
        return writer.write(chunk);
      },
      close() {
        return writer.close();
      },
      abort(reason) {
        return writer.abort(reason);
      }
    });
  }
  var init_compatible_streams = __esm({
    "node_modules/@zip.js/zip.js/lib/core/util/compatible-streams.js"() {
      init_define_AOS_BUNDLED_IMAGES();
      init_constants();
    }
  });

  // node_modules/@zip.js/zip.js/lib/core/codec-registry.js
  function getRegisteredCodec(compressionMethod) {
    return registeredCodecs.get(compressionMethod);
  }
  function getCodecStreams(format) {
    return codecStreams.get(format);
  }
  function setCodecStreams(format, streams) {
    const { CompressionStream: CompressionStream2, DecompressionStream: DecompressionStream2 } = streams;
    if (typeof CompressionStream2 != FUNCTION_TYPE && typeof DecompressionStream2 != FUNCTION_TYPE) {
      throw new Error(ERR_INVALID_CODEC_MODULE);
    }
    codecStreams.set(format, { CompressionStream: CompressionStream2, DecompressionStream: DecompressionStream2 });
  }
  async function ensureCodecStreams(format, codecURI) {
    if (!codecStreams.has(format) && codecURI) {
      setCodecStreams(format, await import(
        /* webpackIgnore: true */
        /* @vite-ignore */
        codecURI
      ));
    }
  }
  var ERR_INVALID_CODEC_MODULE, ERR_UNSUPPORTED_COMPRESSION, registeredCodecs, codecStreams;
  var init_codec_registry = __esm({
    "node_modules/@zip.js/zip.js/lib/core/codec-registry.js"() {
      init_define_AOS_BUNDLED_IMAGES();
      init_constants();
      ERR_INVALID_CODEC_MODULE = "Invalid codec module";
      ERR_UNSUPPORTED_COMPRESSION = "Compression method not supported";
      registeredCodecs = /* @__PURE__ */ new Map();
      codecStreams = /* @__PURE__ */ new Map();
    }
  });

  // node_modules/@zip.js/zip.js/lib/core/streams/zip-entry-stream.js
  function pipeThroughGzipDecompressionStream(readable, gzipStream, outputSize, crc32, sourceErrors) {
    const writer = gzipStream.writable.getWriter();
    const reader = gzipStream.readable.getReader();
    const outputCrc32 = crc32 === UNDEFINED_VALUE ? new Crc32() : UNDEFINED_VALUE;
    let outputLength = 0;
    let trailerWritten = false;
    let settled = false;
    let resolvePull, controller;
    const output = new ReadableStream({
      start(streamController) {
        controller = streamController;
      },
      pull() {
        resumePump();
      },
      cancel(reason) {
        settled = true;
        resumePump();
        return reader.cancel(reason);
      }
    });
    pump();
    drain();
    return output;
    async function pump() {
      const inputReader = readable.getReader();
      try {
        const header = new Uint8Array(GZIP_HEADER_LENGTH);
        header.set(GZIP_HEADER_BYTES);
        await writer.write(header);
        for (; ; ) {
          await outputCapacity();
          await writer.ready;
          const { value, done } = await readSource(inputReader, sourceErrors);
          if (done) {
            break;
          }
          for (const input of splitChunk(value, MAX_INFLATE_INPUT_LENGTH)) {
            await outputCapacity();
            await writer.write(input);
            await writer.write(new Uint8Array(0));
          }
        }
        const trailer = new Uint8Array(GZIP_TRAILER_LENGTH);
        const dataView = getDataView(trailer);
        dataView.setUint32(0, outputCrc32 ? outputCrc32.get() : crc32, true);
        dataView.setUint32(4, outputSize, true);
        trailerWritten = true;
        await writer.write(trailer);
        await writer.close();
      } catch (error) {
        await abort(writer, error);
        await cancel(inputReader, error);
      }
    }
    async function drain() {
      try {
        for (; ; ) {
          const { value, done } = await read();
          if (done) {
            break;
          }
          outputLength += value.length;
          if (outputLength > outputSize) {
            throw new Error(ERR_INVALID_UNCOMPRESSED_SIZE);
          }
          if (outputCrc32) {
            outputCrc32.append(value);
          }
          controller.enqueue(value);
        }
        if (!settled) {
          settled = true;
          controller.close();
        }
      } catch (error) {
        fail(error);
        await cancel(reader, error);
      }
    }
    function read() {
      return reader.read().catch((error) => {
        if (trailerWritten) {
          if (!outputCrc32) {
            throw mapError(error, ERR_INVALID_CRC32);
          }
          if (outputLength != outputSize) {
            throw mapError(error, ERR_INVALID_UNCOMPRESSED_SIZE);
          }
          return { done: true };
        }
        throw mapCodecError(error, sourceErrors);
      });
    }
    function outputCapacity() {
      if (!settled && controller.desiredSize <= 0) {
        return new Promise((resolve) => resolvePull = resolve);
      }
    }
    function resumePump() {
      if (resolvePull) {
        const resolve = resolvePull;
        resolvePull = UNDEFINED_VALUE;
        resolve();
      }
    }
    function fail(error) {
      if (!settled) {
        settled = true;
        controller.error(error);
        resumePump();
      }
    }
  }
  function supportsFormat(StreamClass, format) {
    if (!StreamClass) {
      return false;
    }
    let supportByFormat = formatSupportByStream.get(StreamClass);
    if (!supportByFormat) {
      supportByFormat = /* @__PURE__ */ new Map();
      formatSupportByStream.set(StreamClass, supportByFormat);
    }
    let supported = supportByFormat.get(format);
    if (supported === UNDEFINED_VALUE) {
      try {
        new StreamClass(format);
        supported = true;
      } catch {
        supported = false;
      }
      supportByFormat.set(format, supported);
    }
    return supported;
  }
  function supportsDeflateRaw(StreamClass) {
    return supportsFormat(StreamClass, FORMAT_DEFLATE_RAW);
  }
  function supportsGzip(StreamClass) {
    return supportsFormat(StreamClass, FORMAT_GZIP);
  }
  function setReadable(stream, readable, flush) {
    readable = pipeThrough(readable, new TransformStream({ flush }));
    Object.defineProperty(stream, "readable", {
      get() {
        return readable;
      }
    });
  }
  function createCodecStream(CodecStreamClass, format, options) {
    if (!CodecStreamClass) {
      throw new Error(ERR_UNSUPPORTED_COMPRESSION);
    }
    return new CodecStreamClass(format, options);
  }
  function getGzipCodecStream(useCompressionStream, CodecStreamNative, CodecStreamFallback) {
    if (useCompressionStream && CodecStreamNative) {
      return CodecStreamNative;
    } else if (CodecStreamFallback && CodecStreamFallback.requiresModule) {
      return CodecStreamFallback;
    }
  }
  function pipeThroughCompressionStream(readable, useCompressionStream, options, CompressionStreamNative, CompressionStreamFallback, sourceErrors, maxInputLength) {
    const Stream2 = useCompressionStream && CompressionStreamNative ? CompressionStreamNative : CompressionStreamFallback || CompressionStreamNative;
    const format = options.deflate64 ? FORMAT_DEFLATE64_RAW : FORMAT_DEFLATE_RAW;
    let codecStream;
    try {
      codecStream = new Stream2(format, options);
    } catch (error) {
      if (useCompressionStream && CompressionStreamFallback && Stream2 != CompressionStreamFallback) {
        codecStream = new CompressionStreamFallback(format, options);
      } else {
        throw error;
      }
    }
    return pipeThroughBackpressured(readable, codecStream, sourceErrors, maxInputLength);
  }
  function pipeThrough(readable, transformStream) {
    return toCompatibleReadable(readable).pipeThrough(transformStream);
  }
  function pipeThroughBackpressured(readable, transformStream, sourceErrors, maxInputLength) {
    const writer = transformStream.writable.getWriter();
    const reader = readable.getReader();
    pump();
    return transformStream.readable;
    async function pump() {
      try {
        for (; ; ) {
          await writer.ready;
          const result = await readSource(reader, sourceErrors);
          if (result.done) {
            await writer.close();
            break;
          }
          for (const input of splitChunk(result.value, maxInputLength)) {
            await writer.write(input);
          }
        }
      } catch (error) {
        await abort(writer, error);
        await cancel(reader, error);
      }
    }
  }
  function splitChunk(chunk, maxLength) {
    if (!maxLength || chunk.length <= maxLength) {
      return [chunk];
    }
    const chunks = [];
    for (let offset = 0; offset < chunk.length; offset += maxLength) {
      chunks.push(chunk.subarray(offset, offset + maxLength));
    }
    return chunks;
  }
  async function abort(writer, error) {
    try {
      await writer.abort(error);
    } catch {
    }
  }
  async function cancel(reader, error) {
    try {
      await reader.cancel(error);
    } catch {
    }
  }
  function readSource(reader, sourceErrors) {
    const result = reader.read();
    return sourceErrors ? result.catch((error) => {
      sourceErrors.add(error);
      throw error;
    }) : result;
  }
  function mapCodecError(error, sourceErrors) {
    if (sourceErrors.has(error)) {
      return error;
    }
    return mapError(error, isMemoryError(error) ? ERR_CODEC_OUT_OF_MEMORY : ERR_INVALID_COMPRESSED_DATA);
  }
  function mapMemoryError(error) {
    return isMemoryError(error) ? mapError(error, ERR_CODEC_OUT_OF_MEMORY) : error;
  }
  function isMemoryError(error) {
    return isErrorObject(error) && error.code == Z_MEM_ERROR_CODE;
  }
  function mapError(error, message) {
    const mappedError = new Error(message);
    mappedError.cause = error;
    return mappedError;
  }
  function mapInflateStreamError(readable, sourceErrors) {
    const reader = readable.getReader();
    return new ReadableStream({
      async pull(controller) {
        try {
          const { value, done } = await reader.read();
          if (done) {
            controller.close();
          } else {
            controller.enqueue(value);
          }
        } catch (error) {
          await cancel(reader, error);
          throw mapCodecError(error, sourceErrors);
        }
      },
      cancel(reason) {
        return reader.cancel(reason);
      }
    });
  }
  var ERR_INVALID_UNCOMPRESSED_SIZE, ERR_INVALID_COMPRESSED_DATA, ERR_CODEC_OUT_OF_MEMORY, ERR_INVALID_CRC32, Z_MEM_ERROR_CODE, FORMAT_DEFLATE_RAW, FORMAT_DEFLATE64_RAW, FORMAT_GZIP, GZIP_HEADER_LENGTH, GZIP_TRAILER_LENGTH, GZIP_HEADER_BYTES, MAX_INFLATE_INPUT_LENGTH, DeflateStream, GzipToRawDeflateStream, InflateStream, formatSupportByStream;
  var init_zip_entry_stream = __esm({
    "node_modules/@zip.js/zip.js/lib/core/streams/zip-entry-stream.js"() {
      init_define_AOS_BUNDLED_IMAGES();
      init_crc32();
      init_crc32_stream();
      init_aes_crypto_stream();
      init_zip_crypto_stream();
      init_common_crypto();
      init_constants();
      init_array();
      init_compatible_streams();
      init_error();
      init_codec_registry();
      ERR_INVALID_UNCOMPRESSED_SIZE = "Invalid uncompressed size";
      ERR_INVALID_COMPRESSED_DATA = "Invalid compressed data";
      ERR_CODEC_OUT_OF_MEMORY = "Codec out of memory";
      ERR_INVALID_CRC32 = "Invalid CRC32";
      Z_MEM_ERROR_CODE = "Z_MEM_ERROR";
      FORMAT_DEFLATE_RAW = "deflate-raw";
      FORMAT_DEFLATE64_RAW = "deflate64-raw";
      FORMAT_GZIP = "gzip";
      GZIP_HEADER_LENGTH = 10;
      GZIP_TRAILER_LENGTH = 8;
      GZIP_HEADER_BYTES = [31, 139, 8];
      MAX_INFLATE_INPUT_LENGTH = 64 * 1024;
      DeflateStream = class extends TransformStream {
        constructor(options, { chunkSize, CompressionStreamFallback, CompressionStream: CompressionStream2 }) {
          super({});
          const { compressed, encrypted, useCompressionStream, zipCrypto, computeCrc32, level, deflate64, format, compressionMethod, inputSize } = options;
          const stream = this;
          let crc32Stream, encryptionStream, gzipCrc32Stream;
          let readable = super.readable;
          const codecStreams2 = format && getCodecStreams(format);
          const GzipCompressionStream = getGzipCodecStream(useCompressionStream, CompressionStream2, CompressionStreamFallback);
          const useGzipCrc32 = computeCrc32 && compressed && !deflate64 && !codecStreams2 && (!encrypted || zipCrypto) && Boolean(GzipCompressionStream);
          if ((!encrypted || zipCrypto) && computeCrc32 && !useGzipCrc32) {
            crc32Stream = new Crc32Stream();
            readable = pipeThrough(readable, crc32Stream);
          }
          if (compressed) {
            if (codecStreams2) {
              readable = pipeThroughBackpressured(readable, createCodecStream(codecStreams2.CompressionStream, format, { level, chunkSize, compressionMethod, uncompressedSize: inputSize }));
            } else if (useGzipCrc32) {
              gzipCrc32Stream = new GzipToRawDeflateStream();
              readable = pipeThroughBackpressured(readable, new GzipCompressionStream(FORMAT_GZIP, { level, chunkSize }));
              readable = pipeThrough(readable, gzipCrc32Stream);
            } else {
              try {
                readable = pipeThroughCompressionStream(readable, useCompressionStream, { level, chunkSize }, CompressionStream2, CompressionStreamFallback);
              } catch (error) {
                if (!useCompressionStream && CompressionStreamFallback) {
                  throw mapMemoryError(error);
                }
                let gzipStream;
                try {
                  gzipStream = new CompressionStream2(FORMAT_GZIP);
                } catch {
                  throw mapMemoryError(error);
                }
                readable = pipeThroughBackpressured(readable, gzipStream);
                readable = pipeThrough(readable, new GzipToRawDeflateStream());
              }
            }
          }
          if (encrypted) {
            if (zipCrypto) {
              readable = pipeThrough(readable, new ZipCryptoEncryptionStream(options));
            } else {
              encryptionStream = new AESEncryptionStream(options);
              readable = pipeThrough(readable, encryptionStream);
            }
          }
          setReadable(stream, readable, () => {
            if ((!encrypted || zipCrypto) && computeCrc32) {
              stream.crc32 = useGzipCrc32 ? gzipCrc32Stream.crc32 : new DataView(crc32Stream.value.buffer).getUint32(0);
            }
          });
        }
      };
      GzipToRawDeflateStream = class extends TransformStream {
        constructor() {
          let stream;
          let headerBytesLeft = GZIP_HEADER_LENGTH;
          let trailerCandidate = new Uint8Array(0);
          super({
            transform(chunk, controller) {
              if (headerBytesLeft) {
                const droppedLength = Math.min(headerBytesLeft, chunk.length);
                headerBytesLeft -= droppedLength;
                chunk = chunk.subarray(droppedLength);
                if (!chunk.length) {
                  return;
                }
              }
              const availableLength = trailerCandidate.length + chunk.length;
              if (availableLength <= GZIP_TRAILER_LENGTH) {
                trailerCandidate = concat(trailerCandidate, chunk);
                return;
              }
              const emitLength = availableLength - GZIP_TRAILER_LENGTH;
              const emittedFromTrailer = Math.min(emitLength, trailerCandidate.length);
              controller.enqueue(concat(
                trailerCandidate.subarray(0, emittedFromTrailer),
                chunk.subarray(0, emitLength - emittedFromTrailer)
              ));
              trailerCandidate = concat(
                trailerCandidate.subarray(emittedFromTrailer),
                chunk.subarray(emitLength - emittedFromTrailer)
              );
            },
            flush() {
              const dataView = getDataView(trailerCandidate);
              stream.crc32 = dataView.getUint32(0, true);
              stream.uncompressedSize = dataView.getUint32(4, true);
            }
          });
          stream = this;
        }
      };
      InflateStream = class extends TransformStream {
        constructor(options, { chunkSize, DecompressionStreamFallback, DecompressionStream: DecompressionStream2 }) {
          super({});
          const { zipCrypto, encrypted, checkCrc32, crc32, compressed, useCompressionStream, deflate64, format, compressionMethod, rawBitFlag, outputSize } = options;
          let crc32Stream, decryptionStream, gzipCrc32;
          let readable = super.readable;
          if (encrypted) {
            if (zipCrypto) {
              readable = pipeThrough(readable, new ZipCryptoDecryptionStream(options));
            } else {
              decryptionStream = new AESDecryptionStream(options);
              readable = pipeThrough(readable, decryptionStream);
            }
          }
          if (compressed) {
            const sourceErrors = /* @__PURE__ */ new Set();
            const codecStreams2 = format && getCodecStreams(format);
            let gzipStream;
            if (codecStreams2) {
              readable = pipeThroughBackpressured(readable, createCodecStream(codecStreams2.DecompressionStream, format, { chunkSize, compressionMethod, rawBitFlag, uncompressedSize: outputSize }), sourceErrors);
            } else {
              const GzipDecompressionStream = getGzipCodecStream(useCompressionStream, DecompressionStream2, DecompressionStreamFallback);
              if (checkCrc32 && !deflate64 && crc32 !== UNDEFINED_VALUE && outputSize !== UNDEFINED_VALUE && GzipDecompressionStream) {
                try {
                  gzipStream = new GzipDecompressionStream(FORMAT_GZIP, { chunkSize });
                } catch {
                  gzipStream = UNDEFINED_VALUE;
                }
              }
              if (!gzipStream) {
                try {
                  readable = pipeThroughCompressionStream(readable, useCompressionStream, { chunkSize, deflate64 }, DecompressionStream2, DecompressionStreamFallback, sourceErrors, MAX_INFLATE_INPUT_LENGTH);
                } catch (error) {
                  if (deflate64 || outputSize === UNDEFINED_VALUE || !useCompressionStream && DecompressionStreamFallback) {
                    throw mapMemoryError(error);
                  }
                  try {
                    gzipStream = new DecompressionStream2(FORMAT_GZIP);
                  } catch {
                    throw mapMemoryError(error);
                  }
                }
              }
            }
            if (gzipStream) {
              gzipCrc32 = true;
              readable = pipeThroughGzipDecompressionStream(readable, gzipStream, outputSize, crc32, sourceErrors);
            } else {
              readable = mapInflateStreamError(readable, sourceErrors);
            }
          }
          if (checkCrc32 && !gzipCrc32) {
            crc32Stream = new Crc32Stream();
            readable = pipeThrough(readable, crc32Stream);
          }
          setReadable(this, readable, () => {
            if (crc32Stream) {
              const computedCrc32 = new DataView(crc32Stream.value.buffer).getUint32(0, false);
              if (crc32 != computedCrc32) {
                throw new Error(ERR_INVALID_CRC32);
              }
            }
          });
        }
      };
      formatSupportByStream = /* @__PURE__ */ new Map();
    }
  });

  // node_modules/@zip.js/zip.js/lib/core/streams/codec-stream.js
  var DEFAULT_CHUNK_SIZE2, MESSAGE_EVENT_TYPE, MESSAGE_START, MESSAGE_PULL, MESSAGE_DATA, MESSAGE_ACK_DATA, MESSAGE_CLOSE, CODEC_DEFLATE, CODEC_INFLATE, CodecStream, ChunkStream;
  var init_codec_stream = __esm({
    "node_modules/@zip.js/zip.js/lib/core/streams/codec-stream.js"() {
      init_define_AOS_BUNDLED_IMAGES();
      init_constants();
      init_zip_entry_stream();
      DEFAULT_CHUNK_SIZE2 = 256 * 1024;
      MESSAGE_EVENT_TYPE = "message";
      MESSAGE_START = "start";
      MESSAGE_PULL = "pull";
      MESSAGE_DATA = "data";
      MESSAGE_ACK_DATA = "ack";
      MESSAGE_CLOSE = "close";
      CODEC_DEFLATE = "deflate";
      CODEC_INFLATE = "inflate";
      CodecStream = class extends TransformStream {
        constructor(options, config2) {
          super({});
          const codec = this;
          const { codecType } = options;
          let Stream2;
          if (codecType.startsWith(CODEC_DEFLATE)) {
            Stream2 = DeflateStream;
          } else if (codecType.startsWith(CODEC_INFLATE)) {
            Stream2 = InflateStream;
          }
          codec.outputSize = 0;
          let inputSize = 0;
          const stream = new Stream2(options, config2);
          const readable = super.readable;
          const inputSizeStream = new TransformStream({
            transform(chunk, controller) {
              if (chunk && chunk.length) {
                inputSize += chunk.length;
                controller.enqueue(chunk);
              }
            },
            flush() {
              Object.assign(codec, {
                inputSize
              });
            }
          });
          const outputSizeStream = new TransformStream({
            transform(chunk, controller) {
              if (chunk && chunk.length) {
                controller.enqueue(chunk);
                codec.outputSize += chunk.length;
                if (options.outputSize !== UNDEFINED_VALUE && codec.outputSize > options.outputSize) {
                  throw new Error(ERR_INVALID_UNCOMPRESSED_SIZE);
                }
              }
            },
            flush() {
              const { crc32 } = stream;
              Object.assign(codec, {
                crc32,
                inputSize
              });
            }
          });
          Object.defineProperty(codec, "readable", {
            get() {
              return readable.pipeThrough(inputSizeStream).pipeThrough(stream).pipeThrough(outputSizeStream);
            }
          });
        }
      };
      ChunkStream = class extends TransformStream {
        constructor(chunkSize) {
          const pendingChunks = [];
          let pendingLength = 0;
          let outputSize = 0;
          if (!Number.isFinite(chunkSize) || chunkSize < 1) {
            chunkSize = DEFAULT_CHUNK_SIZE2;
          }
          super({
            transform(chunk, controller) {
              pendingChunks.push(chunk);
              pendingLength += chunk.length;
              while (pendingLength > chunkSize) {
                outputSize += chunkSize;
                controller.enqueue(shiftChunk());
              }
            },
            flush(controller) {
              if (pendingLength) {
                outputSize += pendingLength;
                controller.enqueue(concatChunks(pendingChunks, pendingLength));
              }
            }
          });
          Object.defineProperty(this, "outputSize", {
            get: () => outputSize
          });
          function shiftChunk() {
            const result = new Uint8Array(chunkSize);
            let resultOffset = 0;
            while (resultOffset < chunkSize) {
              const firstChunk = pendingChunks[0];
              const remainingLength = chunkSize - resultOffset;
              if (firstChunk.length <= remainingLength) {
                result.set(firstChunk, resultOffset);
                resultOffset += firstChunk.length;
                pendingChunks.shift();
              } else {
                result.set(firstChunk.subarray(0, remainingLength), resultOffset);
                pendingChunks[0] = firstChunk.subarray(remainingLength);
                resultOffset += remainingLength;
              }
            }
            pendingLength -= chunkSize;
            return result;
          }
          function concatChunks(chunks, length) {
            const result = new Uint8Array(length);
            let offset = 0;
            for (const chunk of chunks) {
              result.set(chunk, offset);
              offset += chunk.length;
            }
            return result;
          }
        }
      };
    }
  });

  // node_modules/@zip.js/zip.js/lib/core/codec-worker.js
  function setWebWorkerBackend(backend) {
    webWorkerBackend = backend;
  }
  async function supportsDeflate(config2) {
    const { CompressionStream: NativeStream, CompressionStreamFallback: FallbackStream } = config2;
    if (FallbackStream && !FallbackStream.requiresModule) {
      return true;
    }
    if (supportsDeflateRaw(NativeStream) || supportsGzip(NativeStream)) {
      return true;
    }
    if (FallbackStream) {
      return await loadModule(config2);
    }
    return false;
  }
  async function loadModule(config2) {
    if (initModule) {
      try {
        await initModule(config2);
        return true;
      } catch {
      }
    }
    return false;
  }
  function disableWebWorker(workerData) {
    if (workerData.createWorker) {
      createWorkerFailed = true;
    } else {
      webWorkerSupported = false;
    }
  }
  async function callHandler(handler, ...parameters) {
    try {
      await handler(...parameters);
    } catch {
    }
  }
  function createWorkerInterface(workerData, config2) {
    return {
      run: () => runWorker(workerData, config2)
    };
  }
  async function runWorker({ options, readable, writable, onTaskFinished, workerOptions }, config2) {
    let codecStream, chunkStream, modulePromise;
    try {
      if (options.compressed && !options.format) {
        const deflate = options.codecType.startsWith(CODEC_DEFLATE);
        const FallbackStream = deflate ? config2.CompressionStreamFallback : config2.DecompressionStreamFallback;
        const NativeStream = deflate ? config2.CompressionStream : config2.DecompressionStream;
        if (!options.useCompressionStream) {
          if (!await moduleLoaded() && (!FallbackStream || FallbackStream.requiresModule)) {
            options.useCompressionStream = true;
          }
        } else if (FallbackStream && FallbackStream.requiresModule && !supportsDeflateRaw(NativeStream)) {
          await moduleLoaded();
        }
      }
      if (options.encrypted && !options.zipCrypto) {
        await moduleLoaded();
      }
      codecStream = new CodecStream(options, config2);
      chunkStream = new ChunkStream(getChunkSize(config2));
      const { signal } = workerOptions.streamOptions;
      await readable.pipeThrough(codecStream).pipeThrough(chunkStream).pipeTo(writable, { preventClose: true, preventAbort: true, signal });
      const {
        crc32,
        inputSize,
        outputSize
      } = codecStream;
      return {
        crc32,
        inputSize,
        outputSize
      };
    } catch (error) {
      if (codecStream) {
        const outputSize = chunkStream ? chunkStream.outputSize : 0;
        workerOptions.outputSize = outputSize;
        if (isErrorObject(error)) {
          try {
            error.outputSize = outputSize;
          } catch {
          }
        }
      }
      throw error;
    } finally {
      onTaskFinished();
    }
    function moduleLoaded() {
      if (!modulePromise) {
        modulePromise = loadModule(config2);
      }
      return modulePromise;
    }
  }
  var ERR_WORKER_STARTUP_TIMEOUT, webWorkerSupported, createWorkerFailed, webWorkerBackend, initModule, CodecWorker, ProgressWatcherStream;
  var init_codec_worker = __esm({
    "node_modules/@zip.js/zip.js/lib/core/codec-worker.js"() {
      init_define_AOS_BUNDLED_IMAGES();
      init_constants();
      init_configuration();
      init_error();
      init_codec_stream();
      ERR_WORKER_STARTUP_TIMEOUT = "Worker startup timeout";
      initModule = () => {
      };
      CodecWorker = class {
        constructor(workerData, { readable, writable }, workerOptions, onTaskFinished) {
          const { options, config: config2, streamOptions, useWebWorkers, workerURI } = workerOptions;
          let { createWorker } = workerOptions;
          const { signal } = streamOptions;
          if (createWorkerFailed) {
            createWorker = UNDEFINED_VALUE;
          }
          Object.assign(workerData, {
            busy: true,
            generation: (workerData.generation || 0) + 1,
            readable: readable.pipeThrough(new ChunkStream(getChunkSize(config2))).pipeThrough(new ProgressWatcherStream(streamOptions), { signal }),
            writable,
            options: Object.assign({}, options),
            workerOptions,
            workerURI,
            createWorker,
            terminate() {
              return new Promise((resolve) => {
                const { worker, busy } = workerData;
                if (busy) {
                  workerData.terminateResolvers = workerData.terminateResolvers || [];
                  workerData.terminateResolvers.push(resolve);
                } else {
                  if (worker) {
                    worker.terminate();
                    workerData.worker = null;
                  }
                  resolve();
                }
                workerData.interface = null;
              });
            },
            onTaskFinished() {
              if (workerData.busy) {
                const { terminateResolvers, worker } = workerData;
                if (terminateResolvers) {
                  workerData.terminateResolvers = null;
                  if (worker) {
                    workerData.terminated = true;
                    worker.terminate();
                  }
                }
                workerData.busy = false;
                const pendingTasks = onTaskFinished(workerData);
                if (terminateResolvers) {
                  terminateResolvers.forEach((resolve) => resolve(pendingTasks));
                }
              }
            }
          });
          if (webWorkerSupported === UNDEFINED_VALUE) {
            webWorkerSupported = typeof Worker != UNDEFINED_TYPE;
          }
          return (useWebWorkers && webWorkerBackend && (webWorkerSupported && workerURI || createWorker) ? webWorkerBackend : createWorkerInterface)(workerData, config2);
        }
      };
      ProgressWatcherStream = class extends TransformStream {
        constructor({ onstart, onprogress, size, onend }) {
          let chunkOffset = 0;
          super({
            async start() {
              if (onstart) {
                await callHandler(onstart, size);
              }
            },
            async transform(chunk, controller) {
              chunkOffset += chunk.length;
              if (onprogress) {
                await callHandler(onprogress, chunkOffset, size);
              }
              controller.enqueue(chunk);
            },
            async flush() {
              if (onend) {
                await callHandler(onend, chunkOffset);
              }
            }
          });
        }
      };
    }
  });

  // node_modules/@zip.js/zip.js/lib/core/codec-pool.js
  async function runWorker2(stream, workerOptions) {
    const { options, config: config2 } = workerOptions;
    const { useWebWorkers, useCompressionStream, compressed, checkCrc32, computeCrc32, encrypted, format, codecURI } = options;
    const { workerURI, createWorker, maxWorkers: maxWorkers2 } = config2;
    if (format) {
      if (codecURI) {
        options.codecURI = resolveCodecURI(codecURI, config2.baseURI);
      }
      await ensureCodecStreams(format, options.codecURI);
    }
    const streamCopy = !compressed && !checkCrc32 && !computeCrc32 && !encrypted;
    const workerSupported = format === UNDEFINED_VALUE || Boolean(options.codecURI);
    workerOptions.useWebWorkers = !streamCopy && workerSupported && (useWebWorkers || useWebWorkers === UNDEFINED_VALUE && config2.useWebWorkers);
    workerOptions.workerURI = workerOptions.useWebWorkers && workerURI ? workerURI : UNDEFINED_VALUE;
    workerOptions.createWorker = workerOptions.useWebWorkers && createWorker ? createWorker : UNDEFINED_VALUE;
    options.useCompressionStream = useCompressionStream || useCompressionStream === UNDEFINED_VALUE && config2.useCompressionStream;
    return (await getWorker()).run();
    async function getWorker() {
      const workerData = pool.find((workerData2) => !workerData2.busy);
      if (workerData) {
        clearTerminateTimeout(workerData);
        return new CodecWorker(workerData, stream, workerOptions, onTaskFinished);
      } else if (pool.length < maxWorkers2) {
        const workerData2 = { indexWorker };
        indexWorker++;
        pool.push(workerData2);
        return new CodecWorker(workerData2, stream, workerOptions, onTaskFinished);
      } else {
        return new Promise((resolve) => {
          pendingRequests.push({ resolve, stream, workerOptions });
          starvationDelay = config2.workerStarvationTimeout;
          armStarvationTimeout();
        });
      }
    }
    function onTaskFinished(workerData) {
      clearStarvationTimeout();
      if (workerData.terminated) {
        workerData.terminated = false;
        return runPendingRequestsInline();
      } else if (pendingRequests.length) {
        const [{ resolve, stream: stream2, workerOptions: workerOptions2 }] = pendingRequests.splice(0, 1);
        resolve(new CodecWorker(workerData, stream2, workerOptions2, onTaskFinished));
        armStarvationTimeout();
      } else if (workerData.worker) {
        clearTerminateTimeout(workerData);
        terminateWorker2(workerData, workerOptions);
      } else {
        pool = pool.filter((data) => data != workerData);
      }
    }
  }
  function resolveCodecURI(codecURI, baseURI) {
    try {
      return new URL(codecURI, baseURI).toString();
    } catch {
      return codecURI;
    }
  }
  function armStarvationTimeout() {
    if (!starvationTimeout && pendingRequests.length && Number.isFinite(starvationDelay) && starvationDelay >= 0) {
      starvationTimeout = setTimeout(onWorkerStarvation, starvationDelay);
    }
  }
  function clearStarvationTimeout() {
    if (starvationTimeout) {
      clearTimeout(starvationTimeout);
      starvationTimeout = null;
    }
  }
  function onWorkerStarvation() {
    starvationTimeout = null;
    if (pendingRequests.length) {
      const [{ resolve, stream, workerOptions }] = pendingRequests.splice(0, 1);
      resolve(new CodecWorker({}, stream, getInlineWorkerOptions(workerOptions), onInlineTaskFinished));
      armStarvationTimeout();
    }
  }
  function runPendingRequestsInline() {
    const tasks = pendingRequests.splice(0).map(({ resolve, stream, workerOptions }) => new Promise((resolveTask) => {
      resolve(new CodecWorker({}, stream, getInlineWorkerOptions(workerOptions), () => {
        onInlineTaskFinished();
        resolveTask();
      }));
    }));
    clearStarvationTimeout();
    return Promise.all(tasks);
  }
  function getInlineWorkerOptions(workerOptions) {
    return Object.assign({}, workerOptions, { useWebWorkers: false, workerURI: UNDEFINED_VALUE, createWorker: UNDEFINED_VALUE });
  }
  function onInlineTaskFinished() {
    clearStarvationTimeout();
    armStarvationTimeout();
  }
  function terminateWorker2(workerData, workerOptions) {
    const { config: config2 } = workerOptions;
    const { terminateWorkerTimeout } = config2;
    if (Number.isFinite(terminateWorkerTimeout) && terminateWorkerTimeout >= 0) {
      workerData.terminateTimeout = setTimeout(async () => {
        pool = pool.filter((data) => data != workerData);
        try {
          await workerData.terminate();
        } catch {
        }
      }, terminateWorkerTimeout);
    }
  }
  function clearTerminateTimeout(workerData) {
    const { terminateTimeout } = workerData;
    if (terminateTimeout) {
      clearTimeout(terminateTimeout);
      workerData.terminateTimeout = null;
    }
  }
  var pool, pendingRequests, starvationTimeout, starvationDelay, indexWorker;
  var init_codec_pool = __esm({
    "node_modules/@zip.js/zip.js/lib/core/codec-pool.js"() {
      init_define_AOS_BUNDLED_IMAGES();
      init_constants();
      init_codec_stream();
      init_codec_registry();
      init_codec_worker();
      pool = [];
      pendingRequests = [];
      indexWorker = 0;
    }
  });

  // node_modules/@zip.js/zip.js/lib/core/util/decode-cp437.js
  function decodeCP437(stringValue) {
    let result = "";
    for (let indexCharacter = 0; indexCharacter < stringValue.length; indexCharacter++) {
      result += CP437[stringValue[indexCharacter]];
    }
    return result;
  }
  var CP437;
  var init_decode_cp437 = __esm({
    "node_modules/@zip.js/zip.js/lib/core/util/decode-cp437.js"() {
      init_define_AOS_BUNDLED_IMAGES();
      CP437 = "\0\u263A\u263B\u2665\u2666\u2663\u2660\u2022\u25D8\u25CB\u25D9\u2642\u2640\u266A\u266B\u263C\u25BA\u25C4\u2195\u203C\xB6\xA7\u25AC\u21A8\u2191\u2193\u2192\u2190\u221F\u2194\u25B2\u25BC !\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~\u2302\xC7\xFC\xE9\xE2\xE4\xE0\xE5\xE7\xEA\xEB\xE8\xEF\xEE\xEC\xC4\xC5\xC9\xE6\xC6\xF4\xF6\xF2\xFB\xF9\xFF\xD6\xDC\xA2\xA3\xA5\u20A7\u0192\xE1\xED\xF3\xFA\xF1\xD1\xAA\xBA\xBF\u2310\xAC\xBD\xBC\xA1\xAB\xBB\u2591\u2592\u2593\u2502\u2524\u2561\u2562\u2556\u2555\u2563\u2551\u2557\u255D\u255C\u255B\u2510\u2514\u2534\u252C\u251C\u2500\u253C\u255E\u255F\u255A\u2554\u2569\u2566\u2560\u2550\u256C\u2567\u2568\u2564\u2565\u2559\u2558\u2552\u2553\u256B\u256A\u2518\u250C\u2588\u2584\u258C\u2590\u2580\u03B1\xDF\u0393\u03C0\u03A3\u03C3\xB5\u03C4\u03A6\u0398\u03A9\u03B4\u221E\u03C6\u03B5\u2229\u2261\xB1\u2265\u2264\u2320\u2321\xF7\u2248\xB0\u2219\xB7\u221A\u207F\xB2\u25A0\xA0".split("");
    }
  });

  // node_modules/@zip.js/zip.js/lib/core/util/decode-text.js
  function decodeText(value, encoding) {
    return decode(value, encoding, true);
  }
  function isUTF8Text(value) {
    if (value.some((byte) => byte > 127)) {
      try {
        new TextDecoder("utf-8", { fatal: true }).decode(value);
        return true;
      } catch {
        return false;
      }
    } else {
      return false;
    }
  }
  function decode(value, encoding, ignoreBOM) {
    if (encoding && encoding.trim().toLowerCase() == "cp437") {
      return decodeCP437(value);
    } else {
      return new TextDecoder(encoding, { ignoreBOM }).decode(value);
    }
  }
  var init_decode_text = __esm({
    "node_modules/@zip.js/zip.js/lib/core/util/decode-text.js"() {
      init_define_AOS_BUNDLED_IMAGES();
      init_decode_cp437();
    }
  });

  // node_modules/@zip.js/zip.js/lib/core/io.js
  function probeBlobSliceReliability() {
    blobSliceProbe = (async () => {
      try {
        const slicedBlob = new Blob([new Uint8Array(3)]).slice(1, 2);
        const streamReader = slicedBlob.stream().getReader();
        let streamedLength = 0;
        let result = await streamReader.read();
        while (!result.done) {
          streamedLength += result.value.length;
          result = await streamReader.read();
        }
        blobSliceReliable = streamedLength == 1;
      } catch {
        blobSliceReliable = false;
      }
    })();
  }
  function ownsWritable(writer) {
    return Boolean(writer && writer.getData);
  }
  async function initStream(stream, initSize) {
    if (stream.init && !stream.initialized) {
      await stream.init(initSize);
    } else {
      return Promise.resolve();
    }
  }
  async function initDiskReader(diskReader) {
    diskReader = new GenericReader(diskReader);
    await initStream(diskReader);
    if (diskReader.size === UNDEFINED_VALUE || !diskReader.readUint8Array) {
      diskReader = new BlobReader(await streamToBlob(diskReader.readable));
      await initStream(diskReader);
    }
    return diskReader;
  }
  function readUint8Array(reader, offset, size) {
    return reader.readUint8Array(offset, size);
  }
  function createReadable(reader, options) {
    if (reader.createReadable) {
      return reader.createReadable(options);
    } else if (reader.readUint8Array) {
      return Reader.prototype.createReadable.call(reader, options);
    } else {
      return reader.readable;
    }
  }
  var ERR_ITERATOR_COMPLETED_TOO_SOON, ERR_WRITER_SIZE_NOT_WRITABLE, DEFAULT_BUFFER_SIZE, DEFAULT_MAXIMUM_RANGE_SIZE, END_OF_CENTRAL_DIR_SEARCH_LENGTH, PROPERTY_NAME_WRITABLE, DISK_BOUNDARY, Stream, Reader, blobSliceReliable, blobSliceProbe, BlobReader, BlobWriter, Uint8ArrayReader, SplitDataReader, SplitDataWriter, GenericReader, GenericWriter;
  var init_io = __esm({
    "node_modules/@zip.js/zip.js/lib/core/io.js"() {
      init_define_AOS_BUNDLED_IMAGES();
      init_constants();
      init_configuration();
      init_array();
      init_compatible_streams();
      init_decode_text();
      ERR_ITERATOR_COMPLETED_TOO_SOON = "Writer iterator completed too soon";
      ERR_WRITER_SIZE_NOT_WRITABLE = "Invalid writer (size must be writable)";
      DEFAULT_BUFFER_SIZE = 256 * 1024;
      DEFAULT_MAXIMUM_RANGE_SIZE = 16 * 1024 * 1024;
      END_OF_CENTRAL_DIR_SEARCH_LENGTH = END_OF_CENTRAL_DIR_LENGTH + MAX_16_BITS;
      PROPERTY_NAME_WRITABLE = "writable";
      DISK_BOUNDARY = /* @__PURE__ */ Symbol();
      Stream = class {
        constructor() {
          this.size = 0;
        }
        init() {
          this.initialized = true;
        }
      };
      Reader = class extends Stream {
        get readable() {
          return this.createReadable();
        }
        createReadable({ offset = 0, size, chunkSize = getChunkSize(getConfiguration()) } = {}) {
          const reader = this;
          let chunkOffset = 0;
          chunkSize = normalizeChunkSize(chunkSize);
          return new ReadableStream({
            async pull(controller) {
              const dataSize = size === UNDEFINED_VALUE ? chunkSize : Math.min(chunkSize, size - chunkOffset);
              const data = await readUint8Array(reader, offset + chunkOffset, dataSize);
              if (data.length) {
                controller.enqueue(data);
                chunkOffset += data.length;
              }
              if (size !== UNDEFINED_VALUE && chunkOffset >= size || !data.length && dataSize) {
                controller.close();
              }
            }
          });
        }
      };
      BlobReader = class extends Reader {
        constructor(blob) {
          super();
          Object.assign(this, {
            sourceBlob: blob,
            size: blob.size
          });
          if (!blobSliceProbe) {
            probeBlobSliceReliability();
          }
        }
        createReadable(options) {
          const reader = this;
          const { sourceBlob, size } = reader;
          const { offset = 0, size: readSize = size - offset } = options || {};
          if (typeof sourceBlob.stream == FUNCTION_TYPE) {
            if (!offset && readSize >= size) {
              return toCompatibleReadable(sourceBlob.stream());
            }
            if (blobSliceReliable) {
              return toCompatibleReadable(sourceBlob.slice(offset, offset + readSize).stream());
            }
          }
          return super.createReadable(options);
        }
        async readUint8Array(offset, length) {
          const reader = this;
          const offsetEnd = offset + length;
          const readsWholeBlob = !offset && offsetEnd >= reader.size;
          const blob = readsWholeBlob ? reader.sourceBlob : reader.sourceBlob.slice(offset, offsetEnd);
          let arrayBuffer = await blob.arrayBuffer();
          const sliceIgnoredByBuggyImplementation = arrayBuffer.byteLength > length;
          if (sliceIgnoredByBuggyImplementation) {
            arrayBuffer = arrayBuffer.slice(offset, offsetEnd);
          }
          return new Uint8Array(arrayBuffer);
        }
      };
      BlobWriter = class extends Stream {
        constructor(contentType) {
          super();
          const writer = this;
          const transformStream = new TransformStream();
          Object.defineProperty(writer, PROPERTY_NAME_WRITABLE, {
            get() {
              return transformStream.writable;
            }
          });
          writer.contentType = contentType;
          writer.blobPromise = streamToBlob(transformStream.readable, contentType);
          writer.blobPromise.catch(() => {
          });
        }
        getData() {
          return this.blobPromise;
        }
      };
      Uint8ArrayReader = class extends Reader {
        constructor(array) {
          super();
          array = new Uint8Array(array.buffer, array.byteOffset, array.byteLength);
          Object.assign(this, {
            array,
            size: array.length
          });
        }
        readUint8Array(index, length) {
          return this.array.slice(index, index + length);
        }
      };
      SplitDataReader = class extends Reader {
        constructor(readers) {
          super();
          this.readers = readers;
        }
        async init() {
          const reader = this;
          reader.lastDiskNumber = 0;
          const readers = reader.readers = await Promise.all(reader.readers.map(initDiskReader));
          reader.diskOffsets = readers.map((diskReader) => {
            const diskOffset = reader.size;
            reader.size += diskReader.size;
            return diskOffset;
          });
          super.init();
        }
        getDiskOffset(diskNumber) {
          const { diskOffsets, size } = this;
          const diskOffset = diskOffsets[diskNumber];
          return diskOffset === UNDEFINED_VALUE ? size : diskOffset;
        }
        async readUint8Array(offset, length) {
          const reader = this;
          const { readers } = this;
          let result;
          let currentDiskNumber = 0;
          let currentReaderOffset = offset;
          while (readers[currentDiskNumber] && currentReaderOffset >= readers[currentDiskNumber].size) {
            currentReaderOffset -= readers[currentDiskNumber].size;
            currentDiskNumber++;
          }
          const currentReader = readers[currentDiskNumber];
          if (currentReader) {
            const currentReaderSize = currentReader.size;
            if (currentReaderOffset + length <= currentReaderSize) {
              result = await readUint8Array(currentReader, currentReaderOffset, length);
            } else {
              const chunkLength = currentReaderSize - currentReaderOffset;
              const firstPart = await readUint8Array(currentReader, currentReaderOffset, chunkLength);
              const secondPart = await reader.readUint8Array(offset + chunkLength, length - chunkLength);
              result = concat(firstPart, secondPart);
            }
          } else {
            result = EMPTY_UINT8_ARRAY;
          }
          reader.lastDiskNumber = Math.max(currentDiskNumber, reader.lastDiskNumber);
          return result;
        }
      };
      SplitDataWriter = class extends Stream {
        constructor(writerGenerator, maxSize = 4294967295) {
          super();
          const writer = this;
          Object.assign(writer, {
            diskNumber: 0,
            diskOffset: 0,
            size: 0,
            maxSize,
            availableSize: maxSize
          });
          let diskSourceWriter, diskWritable, diskWriter;
          const writable = new WritableStream({
            async write(chunk) {
              if (chunk === DISK_BOUNDARY) {
                if (diskWriter) {
                  await endDisk();
                }
                return;
              }
              const { availableSize } = writer;
              if (!diskWriter) {
                const { value, done } = await writerGenerator.next();
                if (done && !value) {
                  throw new Error(ERR_ITERATOR_COMPLETED_TOO_SOON);
                } else {
                  diskSourceWriter = new GenericWriter(value);
                  diskSourceWriter.size = 0;
                  if (diskSourceWriter.maxSize) {
                    writer.maxSize = diskSourceWriter.maxSize;
                  }
                  writer.availableSize = writer.maxSize;
                  await initStream(diskSourceWriter);
                  diskWritable = diskSourceWriter.writable;
                  diskWriter = diskWritable.getWriter();
                }
                await this.write(chunk);
              } else if (chunk.length >= availableSize) {
                await writeChunk(chunk.subarray(0, availableSize));
                await endDisk();
                if (chunk.length > availableSize) {
                  await this.write(chunk.subarray(availableSize));
                }
              } else {
                await writeChunk(chunk);
              }
            },
            async close() {
              if (diskWriter) {
                await diskWriter.ready;
                await closeDiskWriter();
              }
            },
            async abort(reason) {
              if (diskWriter) {
                await diskWriter.abort(reason);
              }
            }
          });
          Object.defineProperty(writer, PROPERTY_NAME_WRITABLE, {
            get() {
              return writable;
            }
          });
          async function writeChunk(chunk) {
            const chunkLength = chunk.length;
            if (chunkLength) {
              await diskWriter.ready;
              await diskWriter.write(chunk);
              diskSourceWriter.size += chunkLength;
              writer.availableSize -= chunkLength;
            }
          }
          async function endDisk() {
            await closeDiskWriter();
            writer.diskOffset += diskSourceWriter.size;
            writer.diskNumber++;
            diskWriter = null;
            writer.availableSize = writer.maxSize;
          }
          async function closeDiskWriter() {
            await diskWriter.close();
          }
        }
        async closeDisk() {
          const streamWriter = this.writable.getWriter();
          try {
            await streamWriter.ready;
            await streamWriter.write(DISK_BOUNDARY);
          } finally {
            streamWriter.releaseLock();
          }
        }
      };
      GenericReader = class {
        constructor(reader) {
          if (Array.isArray(reader)) {
            reader = new SplitDataReader(reader);
          }
          if (reader instanceof ReadableStream || typeof reader.getReader == FUNCTION_TYPE) {
            reader = {
              readable: toCompatibleReadable(reader)
            };
          }
          return reader;
        }
      };
      GenericWriter = class {
        constructor(writer) {
          if (writer.writable === UNDEFINED_VALUE && typeof writer.next == FUNCTION_TYPE) {
            writer = new SplitDataWriter(writer);
          }
          if (writer instanceof WritableStream || typeof writer.getWriter == FUNCTION_TYPE) {
            writer = {
              writable: toCompatibleWritable(writer)
            };
          }
          try {
            writer.size = writer.size === UNDEFINED_VALUE ? 0 : writer.size;
          } catch {
            throw new Error(ERR_WRITER_SIZE_NOT_WRITABLE);
          }
          return writer;
        }
      };
    }
  });

  // node_modules/@zip.js/zip.js/lib/core/util/warnings.js
  function addWarning(warnings, reason, filename) {
    if (!warnings.some((warning) => warning.reason == reason)) {
      const warning = { reason };
      if (filename !== UNDEFINED_VALUE) {
        warning.filename = filename;
      }
      warnings.push(warning);
    }
  }
  var init_warnings = __esm({
    "node_modules/@zip.js/zip.js/lib/core/util/warnings.js"() {
      init_define_AOS_BUNDLED_IMAGES();
      init_constants();
    }
  });

  // node_modules/@zip.js/zip.js/lib/core/zip-entry.js
  function getUserExtraField(extraField) {
    if (extraField) {
      const userExtraField = /* @__PURE__ */ new Map();
      extraField.forEach((field, type) => {
        if (!INTERPRETED_EXTRA_FIELD_TYPES.has(type)) {
          userExtraField.set(type, field.data);
        }
      });
      if (userExtraField.size) {
        return userExtraField;
      }
    }
  }
  function getEncryptionOverhead(encrypted, zipCrypto, encryptionStrength) {
    return encrypted ? zipCrypto ? 12 : 16 + encryptionStrength * 4 : 0;
  }
  var PROPERTY_NAME_FILENAME, PROPERTY_NAME_RAW_FILENAME, PROPERTY_NAME_COMMENT, PROPERTY_NAME_RAW_COMMENT, PROPERTY_NAME_UNCOMPRESSED_SIZE, PROPERTY_NAME_COMPRESSED_SIZE, PROPERTY_NAME_OFFSET, PROPERTY_NAME_DISK_NUMBER_START, PROPERTY_NAME_LAST_MODIFICATION_DATE, PROPERTY_NAME_RAW_LAST_MODIFICATION_DATE, PROPERTY_NAME_LAST_ACCESS_DATE, PROPERTY_NAME_RAW_LAST_ACCESS_DATE, PROPERTY_NAME_CREATION_DATE, PROPERTY_NAME_RAW_CREATION_DATE, PROPERTY_NAME_INTERNAL_FILE_ATTRIBUTES, PROPERTY_NAME_EXTERNAL_FILE_ATTRIBUTES, PROPERTY_NAME_MSDOS_ATTRIBUTES_RAW, PROPERTY_NAME_MSDOS_ATTRIBUTES, PROPERTY_NAME_MS_DOS_COMPATIBLE, PROPERTY_NAME_ZIP64, PROPERTY_NAME_ENCRYPTED, PROPERTY_NAME_VERSION, PROPERTY_NAME_VERSION_MADE_BY, PROPERTY_NAME_ZIPCRYPTO, PROPERTY_NAME_DIRECTORY, PROPERTY_NAME_EXECUTABLE, PROPERTY_NAME_SYMLINK, PROPERTY_NAME_COMPRESSION_METHOD, PROPERTY_NAME_SIGNATURE, PROPERTY_NAME_CRC32, PROPERTY_NAME_EXTRA_FIELD, PROPERTY_NAME_EXTRA_FIELD_INFOZIP, PROPERTY_NAME_EXTRA_FIELD_UNIX, PROPERTY_NAME_EXTRA_FIELD_UNIX_TYPE1, PROPERTY_NAME_EXTRA_FIELD_PKWARE_UNIX, PROPERTY_NAME_UID, PROPERTY_NAME_GID, PROPERTY_NAME_UNIX_MODE, PROPERTY_NAME_SETUID, PROPERTY_NAME_SETGID, PROPERTY_NAME_STICKY, PROPERTY_NAME_BITFLAG, PROPERTY_NAME_RAW_BITFLAG, PROPERTY_NAME_FILENAME_LENGTH, PROPERTY_NAME_EXTRA_FIELD_LENGTH, PROPERTY_NAME_UNIX_EXTERNAL_UPPER, PROPERTY_NAME_FILENAME_UTF8, PROPERTY_NAME_COMMENT_UTF8, PROPERTY_NAME_RAW_EXTRA_FIELD, PROPERTY_NAME_EXTRA_FIELD_ZIP64, PROPERTY_NAME_EXTRA_FIELD_UNICODE_PATH, PROPERTY_NAME_EXTRA_FIELD_UNICODE_COMMENT, PROPERTY_NAME_EXTRA_FIELD_AES, PROPERTY_NAME_EXTRA_FIELD_NTFS, PROPERTY_NAME_EXTRA_FIELD_EXTENDED_TIMESTAMP, PROPERTY_NAME_EXTRA_FIELD_USDZ, PROPERTY_NAMES, Entry, INTERPRETED_EXTRA_FIELD_TYPES;
  var init_zip_entry = __esm({
    "node_modules/@zip.js/zip.js/lib/core/zip-entry.js"() {
      init_define_AOS_BUNDLED_IMAGES();
      init_constants();
      PROPERTY_NAME_FILENAME = "filename";
      PROPERTY_NAME_RAW_FILENAME = "rawFilename";
      PROPERTY_NAME_COMMENT = "comment";
      PROPERTY_NAME_RAW_COMMENT = "rawComment";
      PROPERTY_NAME_UNCOMPRESSED_SIZE = "uncompressedSize";
      PROPERTY_NAME_COMPRESSED_SIZE = "compressedSize";
      PROPERTY_NAME_OFFSET = "offset";
      PROPERTY_NAME_DISK_NUMBER_START = "diskNumberStart";
      PROPERTY_NAME_LAST_MODIFICATION_DATE = "lastModDate";
      PROPERTY_NAME_RAW_LAST_MODIFICATION_DATE = "rawLastModDate";
      PROPERTY_NAME_LAST_ACCESS_DATE = "lastAccessDate";
      PROPERTY_NAME_RAW_LAST_ACCESS_DATE = "rawLastAccessDate";
      PROPERTY_NAME_CREATION_DATE = "creationDate";
      PROPERTY_NAME_RAW_CREATION_DATE = "rawCreationDate";
      PROPERTY_NAME_INTERNAL_FILE_ATTRIBUTES = "internalFileAttributes";
      PROPERTY_NAME_EXTERNAL_FILE_ATTRIBUTES = "externalFileAttributes";
      PROPERTY_NAME_MSDOS_ATTRIBUTES_RAW = "msdosAttributesRaw";
      PROPERTY_NAME_MSDOS_ATTRIBUTES = "msdosAttributes";
      PROPERTY_NAME_MS_DOS_COMPATIBLE = "msDosCompatible";
      PROPERTY_NAME_ZIP64 = "zip64";
      PROPERTY_NAME_ENCRYPTED = "encrypted";
      PROPERTY_NAME_VERSION = "version";
      PROPERTY_NAME_VERSION_MADE_BY = "versionMadeBy";
      PROPERTY_NAME_ZIPCRYPTO = "zipCrypto";
      PROPERTY_NAME_DIRECTORY = "directory";
      PROPERTY_NAME_EXECUTABLE = "executable";
      PROPERTY_NAME_SYMLINK = "symlink";
      PROPERTY_NAME_COMPRESSION_METHOD = "compressionMethod";
      PROPERTY_NAME_SIGNATURE = "signature";
      PROPERTY_NAME_CRC32 = "crc32";
      PROPERTY_NAME_EXTRA_FIELD = "extraField";
      PROPERTY_NAME_EXTRA_FIELD_INFOZIP = "extraFieldInfoZip";
      PROPERTY_NAME_EXTRA_FIELD_UNIX = "extraFieldUnix";
      PROPERTY_NAME_EXTRA_FIELD_UNIX_TYPE1 = "extraFieldUnixType1";
      PROPERTY_NAME_EXTRA_FIELD_PKWARE_UNIX = "extraFieldPkwareUnix";
      PROPERTY_NAME_UID = "uid";
      PROPERTY_NAME_GID = "gid";
      PROPERTY_NAME_UNIX_MODE = "unixMode";
      PROPERTY_NAME_SETUID = "setuid";
      PROPERTY_NAME_SETGID = "setgid";
      PROPERTY_NAME_STICKY = "sticky";
      PROPERTY_NAME_BITFLAG = "bitFlag";
      PROPERTY_NAME_RAW_BITFLAG = "rawBitFlag";
      PROPERTY_NAME_FILENAME_LENGTH = "filenameLength";
      PROPERTY_NAME_EXTRA_FIELD_LENGTH = "extraFieldLength";
      PROPERTY_NAME_UNIX_EXTERNAL_UPPER = "unixExternalUpper";
      PROPERTY_NAME_FILENAME_UTF8 = "filenameUTF8";
      PROPERTY_NAME_COMMENT_UTF8 = "commentUTF8";
      PROPERTY_NAME_RAW_EXTRA_FIELD = "rawExtraField";
      PROPERTY_NAME_EXTRA_FIELD_ZIP64 = "extraFieldZip64";
      PROPERTY_NAME_EXTRA_FIELD_UNICODE_PATH = "extraFieldUnicodePath";
      PROPERTY_NAME_EXTRA_FIELD_UNICODE_COMMENT = "extraFieldUnicodeComment";
      PROPERTY_NAME_EXTRA_FIELD_AES = "extraFieldAES";
      PROPERTY_NAME_EXTRA_FIELD_NTFS = "extraFieldNTFS";
      PROPERTY_NAME_EXTRA_FIELD_EXTENDED_TIMESTAMP = "extraFieldExtendedTimestamp";
      PROPERTY_NAME_EXTRA_FIELD_USDZ = "extraFieldUSDZ";
      PROPERTY_NAMES = [
        PROPERTY_NAME_FILENAME,
        PROPERTY_NAME_RAW_FILENAME,
        PROPERTY_NAME_UNCOMPRESSED_SIZE,
        PROPERTY_NAME_COMPRESSED_SIZE,
        PROPERTY_NAME_LAST_MODIFICATION_DATE,
        PROPERTY_NAME_RAW_LAST_MODIFICATION_DATE,
        PROPERTY_NAME_COMMENT,
        PROPERTY_NAME_RAW_COMMENT,
        PROPERTY_NAME_LAST_ACCESS_DATE,
        PROPERTY_NAME_RAW_LAST_ACCESS_DATE,
        PROPERTY_NAME_CREATION_DATE,
        PROPERTY_NAME_RAW_CREATION_DATE,
        PROPERTY_NAME_OFFSET,
        PROPERTY_NAME_DISK_NUMBER_START,
        PROPERTY_NAME_INTERNAL_FILE_ATTRIBUTES,
        PROPERTY_NAME_EXTERNAL_FILE_ATTRIBUTES,
        PROPERTY_NAME_MSDOS_ATTRIBUTES_RAW,
        PROPERTY_NAME_MSDOS_ATTRIBUTES,
        PROPERTY_NAME_MS_DOS_COMPATIBLE,
        PROPERTY_NAME_ZIP64,
        PROPERTY_NAME_ENCRYPTED,
        PROPERTY_NAME_VERSION,
        PROPERTY_NAME_VERSION_MADE_BY,
        PROPERTY_NAME_ZIPCRYPTO,
        PROPERTY_NAME_DIRECTORY,
        PROPERTY_NAME_EXECUTABLE,
        PROPERTY_NAME_SYMLINK,
        PROPERTY_NAME_COMPRESSION_METHOD,
        PROPERTY_NAME_SIGNATURE,
        PROPERTY_NAME_CRC32,
        PROPERTY_NAME_EXTRA_FIELD,
        PROPERTY_NAME_EXTRA_FIELD_UNIX,
        PROPERTY_NAME_EXTRA_FIELD_INFOZIP,
        PROPERTY_NAME_EXTRA_FIELD_UNIX_TYPE1,
        PROPERTY_NAME_EXTRA_FIELD_PKWARE_UNIX,
        PROPERTY_NAME_UID,
        PROPERTY_NAME_GID,
        PROPERTY_NAME_UNIX_MODE,
        PROPERTY_NAME_UNIX_EXTERNAL_UPPER,
        PROPERTY_NAME_SETUID,
        PROPERTY_NAME_SETGID,
        PROPERTY_NAME_STICKY,
        PROPERTY_NAME_BITFLAG,
        PROPERTY_NAME_RAW_BITFLAG,
        PROPERTY_NAME_FILENAME_LENGTH,
        PROPERTY_NAME_EXTRA_FIELD_LENGTH,
        PROPERTY_NAME_FILENAME_UTF8,
        PROPERTY_NAME_COMMENT_UTF8,
        PROPERTY_NAME_RAW_EXTRA_FIELD,
        PROPERTY_NAME_EXTRA_FIELD_ZIP64,
        PROPERTY_NAME_EXTRA_FIELD_UNICODE_PATH,
        PROPERTY_NAME_EXTRA_FIELD_UNICODE_COMMENT,
        PROPERTY_NAME_EXTRA_FIELD_AES,
        PROPERTY_NAME_EXTRA_FIELD_NTFS,
        PROPERTY_NAME_EXTRA_FIELD_EXTENDED_TIMESTAMP,
        PROPERTY_NAME_EXTRA_FIELD_USDZ
      ];
      Entry = class {
        constructor(data) {
          PROPERTY_NAMES.forEach((name) => this[name] = data[name]);
        }
      };
      INTERPRETED_EXTRA_FIELD_TYPES = /* @__PURE__ */ new Set([
        EXTRAFIELD_TYPE_ZIP64,
        EXTRAFIELD_TYPE_AES,
        EXTRAFIELD_TYPE_NTFS,
        EXTRAFIELD_TYPE_EXTENDED_TIMESTAMP,
        EXTRAFIELD_TYPE_UNICODE_PATH,
        EXTRAFIELD_TYPE_UNICODE_COMMENT,
        EXTRAFIELD_TYPE_USDZ,
        EXTRAFIELD_TYPE_INFOZIP,
        EXTRAFIELD_TYPE_UNIX,
        EXTRAFIELD_TYPE_UNIX_TYPE1,
        EXTRAFIELD_TYPE_PKWARE_UNIX
      ]);
    }
  });

  // node_modules/@zip.js/zip.js/lib/core/zip-reader.js
  var zip_reader_exports = {};
  __export(zip_reader_exports, {
    ERR_AMBIGUOUS_ARCHIVE: () => ERR_AMBIGUOUS_ARCHIVE,
    ERR_BAD_FORMAT: () => ERR_BAD_FORMAT,
    ERR_CENTRAL_DIRECTORY_NOT_FOUND: () => ERR_CENTRAL_DIRECTORY_NOT_FOUND,
    ERR_CODEC_OUT_OF_MEMORY: () => ERR_CODEC_OUT_OF_MEMORY,
    ERR_ENCRYPTED: () => ERR_ENCRYPTED,
    ERR_ENCRYPTED_CENTRAL_DIRECTORY: () => ERR_ENCRYPTED_CENTRAL_DIRECTORY,
    ERR_ENTRY_DATA_OUT_OF_BOUNDS: () => ERR_ENTRY_DATA_OUT_OF_BOUNDS,
    ERR_EOCDR_LOCATOR_ZIP64_NOT_FOUND: () => ERR_EOCDR_LOCATOR_ZIP64_NOT_FOUND,
    ERR_EOCDR_NOT_FOUND: () => ERR_EOCDR_NOT_FOUND,
    ERR_EXTRAFIELD_ZIP64_NOT_FOUND: () => ERR_EXTRAFIELD_ZIP64_NOT_FOUND,
    ERR_INVALID_AUTHENTICATION_CODE: () => ERR_INVALID_AUTHENTICATION_CODE,
    ERR_INVALID_COMPRESSED_DATA: () => ERR_INVALID_COMPRESSED_DATA,
    ERR_INVALID_CRC32: () => ERR_INVALID_CRC32,
    ERR_INVALID_FILENAME_VALIDATION: () => ERR_INVALID_FILENAME_VALIDATION,
    ERR_INVALID_MAX_APPENDED_DATA_SIZE: () => ERR_INVALID_MAX_APPENDED_DATA_SIZE,
    ERR_INVALID_PASSWORD: () => ERR_INVALID_PASSWORD,
    ERR_INVALID_STRICTNESS: () => ERR_INVALID_STRICTNESS,
    ERR_INVALID_UNCOMPRESSED_SIZE: () => ERR_INVALID_UNCOMPRESSED_SIZE,
    ERR_LOCAL_FILE_HEADER_NOT_FOUND: () => ERR_LOCAL_FILE_HEADER_NOT_FOUND,
    ERR_OVERLAPPING_ENTRY: () => ERR_OVERLAPPING_ENTRY,
    ERR_SPLIT_ZIP_FILE: () => ERR_SPLIT_ZIP_FILE,
    ERR_UNSAFE_FILENAME: () => ERR_UNSAFE_FILENAME,
    ERR_UNSUPPORTED_COMPRESSION: () => ERR_UNSUPPORTED_COMPRESSION,
    ERR_UNSUPPORTED_ENCRYPTION: () => ERR_UNSUPPORTED_ENCRYPTION,
    ERR_UNSUPPORTED_UINT64: () => ERR_UNSUPPORTED_UINT64,
    ERR_WORKER_STARTUP_TIMEOUT: () => ERR_WORKER_STARTUP_TIMEOUT,
    WARNING_APPENDED_DATA: () => WARNING_APPENDED_DATA,
    WARNING_COMPRESSED_PATCHED_DATA: () => WARNING_COMPRESSED_PATCHED_DATA,
    WARNING_DUPLICATE_FILENAME: () => WARNING_DUPLICATE_FILENAME,
    WARNING_MALFORMED_EXTRA_FIELD: () => WARNING_MALFORMED_EXTRA_FIELD,
    WARNING_MISMATCHED_CENTRAL_DIRECTORY_OFFSET: () => WARNING_MISMATCHED_CENTRAL_DIRECTORY_OFFSET,
    WARNING_MISMATCHED_LOCAL_FILE_HEADER_BIT_FLAG: () => WARNING_MISMATCHED_LOCAL_FILE_HEADER_BIT_FLAG,
    WARNING_MISMATCHED_LOCAL_FILE_HEADER_COMPRESSION_METHOD: () => WARNING_MISMATCHED_LOCAL_FILE_HEADER_COMPRESSION_METHOD,
    WARNING_MISMATCHED_LOCAL_FILE_HEADER_CRC32_OR_SIZES: () => WARNING_MISMATCHED_LOCAL_FILE_HEADER_CRC32_OR_SIZES,
    WARNING_MISMATCHED_LOCAL_FILE_HEADER_FILENAME: () => WARNING_MISMATCHED_LOCAL_FILE_HEADER_FILENAME,
    WARNING_MISMATCHED_ZIP64_END_OF_CENTRAL_DIRECTORY: () => WARNING_MISMATCHED_ZIP64_END_OF_CENTRAL_DIRECTORY,
    WARNING_MISSING_ZIP64_EXTRA_FIELD: () => WARNING_MISSING_ZIP64_EXTRA_FIELD,
    WARNING_MULTIPLE_END_OF_CENTRAL_DIRECTORY: () => WARNING_MULTIPLE_END_OF_CENTRAL_DIRECTORY,
    WARNING_PREPENDED_CENTRAL_DIRECTORY: () => WARNING_PREPENDED_CENTRAL_DIRECTORY,
    WARNING_PREPENDED_DATA: () => WARNING_PREPENDED_DATA,
    WARNING_TRAILING_CENTRAL_DIRECTORY_DATA: () => WARNING_TRAILING_CENTRAL_DIRECTORY_DATA,
    WARNING_UNKNOWN_VERSION: () => WARNING_UNKNOWN_VERSION,
    WARNING_UNKNOWN_ZIP64_EXTENSIBLE_DATA: () => WARNING_UNKNOWN_ZIP64_EXTENSIBLE_DATA,
    WARNING_UNSORTED_CENTRAL_DIRECTORY: () => WARNING_UNSORTED_CENTRAL_DIRECTORY,
    WARNING_WRAPPED_ENTRIES_COUNT: () => WARNING_WRAPPED_ENTRIES_COUNT,
    ZipReader: () => ZipReader,
    ZipReaderStream: () => ZipReaderStream,
    getEntryDataDescriptorLength: () => getEntryDataDescriptorLength,
    isZipFile: () => isZipFile
  });
  function createEntryStream(entry, pendingEntries) {
    const { readable, writable } = new TransformStream();
    let dataReader;
    const entryStream = {
      cancel: async (reason) => {
        pendingEntries.delete(entryStream);
        await (dataReader ? dataReader.cancel(reason) : readable.cancel(reason));
      }
    };
    entryStream.readable = new ReadableStream({
      async pull(controller) {
        if (!dataReader) {
          dataReader = readable.getReader();
          pendingEntries.add(entryStream);
          getData();
        }
        const { done, value } = await dataReader.read();
        if (done) {
          controller.close();
        } else {
          controller.enqueue(value);
        }
      },
      cancel: (reason) => entryStream.cancel(reason)
    }, { highWaterMark: 0 });
    return entryStream;
    async function getData() {
      try {
        await entry.getData(writable, { preventClose: false });
      } catch (error) {
        try {
          await writable.abort(error);
        } catch {
        }
      } finally {
        pendingEntries.delete(entryStream);
      }
    }
  }
  async function isZipFile(reader, options = {}) {
    reader = new GenericReader(reader);
    await initStream(reader);
    if (reader.size === UNDEFINED_VALUE || !reader.readUint8Array) {
      reader = new BlobReader(await streamToBlob(reader.readable));
      await initStream(reader);
    }
    if (reader.size < END_OF_CENTRAL_DIR_LENGTH) {
      return false;
    }
    const strictness = getStrictness(options, {});
    const rejectAmbiguousEndOfDirectory = strictness != STRICTNESS_TOLERANT;
    const maxAppendedDataSize = getMaxAppendedDataSize(options[OPTION_MAX_APPENDED_DATA_SIZE], strictness);
    const { endOfDirectoryInfo, endOfDirectoryReachingEndCount } = await findEndOfCentralDirectory(reader, rejectAmbiguousEndOfDirectory, maxAppendedDataSize);
    if (!endOfDirectoryInfo || strictness == STRICTNESS_STRICT && endOfDirectoryReachingEndCount > 1) {
      return false;
    }
    const commentLength = getUint16(getDataView(endOfDirectoryInfo), 20);
    const appendedDataOffset = endOfDirectoryInfo.offset + END_OF_CENTRAL_DIR_LENGTH + commentLength;
    return reader.size - appendedDataOffset <= maxAppendedDataSize;
  }
  function detectEncryptedCentralDirectory(directoryView) {
    return directoryView.byteLength >= 4 && getUint32(directoryView, 0) == ARCHIVE_EXTRA_DATA_SIGNATURE;
  }
  function getWrappedFilesLength(directoryView, directoryArray, offset) {
    let wrappedFilesLength = 0;
    while (offset + CENTRAL_FILE_HEADER_LENGTH <= directoryArray.length && getUint32(directoryView, offset) == CENTRAL_FILE_HEADER_SIGNATURE) {
      offset += CENTRAL_FILE_HEADER_LENGTH + getUint16(directoryView, offset + 28) + getUint16(directoryView, offset + 30) + getUint16(directoryView, offset + 32);
      wrappedFilesLength++;
    }
    return wrappedFilesLength % (MAX_16_BITS + 1) ? 0 : wrappedFilesLength;
  }
  function pointsAtDirectory(reader, offset) {
    return startsWithSignature(reader, offset, CENTRAL_FILE_HEADER_SIGNATURE);
  }
  async function startsWithSignature(reader, offset, signature) {
    if (offset < 0 || offset + 4 > reader.size) {
      return false;
    }
    const signatureArray = await readUint8Array(reader, offset, 4);
    return getUint32(getDataView(signatureArray), 0) == signature;
  }
  async function findDigitalSignatureRecordOffset(reader, endOffset) {
    const startOffset = Math.max(0, endOffset - (6 + MAX_16_BITS));
    const tailArray = await readUint8Array(reader, startOffset, endOffset - startOffset);
    const tailView = getDataView(tailArray);
    for (let indexByte = tailArray.length - 6; indexByte >= 0; indexByte--) {
      if (getUint32(tailView, indexByte) == DIGITAL_SIGNATURE_RECORD_SIGNATURE && indexByte + 6 + getUint16(tailView, indexByte + 4) == tailArray.length) {
        return startOffset + indexByte;
      }
    }
  }
  async function findZip64EndOfDirectoryOffset(reader, endOffset) {
    const startOffset = Math.max(0, endOffset - (ZIP64_END_OF_CENTRAL_DIR_LENGTH + MAX_16_BITS));
    const tailArray = await readUint8Array(reader, startOffset, endOffset - startOffset);
    const tailView = getDataView(tailArray);
    for (let indexByte = tailArray.length - ZIP64_END_OF_CENTRAL_DIR_LENGTH; indexByte >= 0; indexByte--) {
      if (getUint32(tailView, indexByte) == ZIP64_END_OF_CENTRAL_DIR_SIGNATURE && indexByte + 12 + Number(tailView.getBigUint64(indexByte + 4, true)) == tailArray.length) {
        return startOffset + indexByte;
      }
    }
  }
  async function probeLocalHeaders(reader, directoryArray, directoryView, offsetDelta) {
    let result = { localHeaderFound: false, shiftedLocalHeaderFound: false };
    let recordOffset = 0;
    while (recordOffset + CENTRAL_FILE_HEADER_LENGTH <= directoryArray.length && getUint32(directoryView, recordOffset) == CENTRAL_FILE_HEADER_SIGNATURE) {
      const localHeaderOffset = getLocalHeaderOffset(directoryArray, directoryView, recordOffset);
      if (localHeaderOffset !== UNDEFINED_VALUE) {
        const localHeaderFound = await startsWithSignature(reader, localHeaderOffset, LOCAL_FILE_HEADER_SIGNATURE);
        const shiftedLocalHeaderFound = await startsWithSignature(reader, localHeaderOffset + offsetDelta, LOCAL_FILE_HEADER_SIGNATURE);
        if (!recordOffset) {
          result = { localHeaderFound, shiftedLocalHeaderFound };
        }
        if (localHeaderFound != shiftedLocalHeaderFound) {
          return { localHeaderFound, shiftedLocalHeaderFound };
        }
      }
      recordOffset += CENTRAL_FILE_HEADER_LENGTH + getUint16(directoryView, recordOffset + 28) + getUint16(directoryView, recordOffset + 30) + getUint16(directoryView, recordOffset + 32);
    }
    return result;
  }
  function getLocalHeaderOffset(directoryArray, directoryView, recordOffset) {
    const localHeaderOffset = getUint32(directoryView, recordOffset + 42);
    if (localHeaderOffset != MAX_32_BITS) {
      return localHeaderOffset;
    }
    let offsetExtraField = recordOffset + CENTRAL_FILE_HEADER_LENGTH + getUint16(directoryView, recordOffset + 28);
    const endExtraField = Math.min(offsetExtraField + getUint16(directoryView, recordOffset + 30), directoryArray.length);
    while (offsetExtraField + 4 <= endExtraField) {
      const type = getUint16(directoryView, offsetExtraField);
      const size = getUint16(directoryView, offsetExtraField + 2);
      if (type == EXTRAFIELD_TYPE_ZIP64) {
        let offsetValue = offsetExtraField + 4;
        if (getUint32(directoryView, recordOffset + 24) == MAX_32_BITS) {
          offsetValue += 8;
        }
        if (getUint32(directoryView, recordOffset + 20) == MAX_32_BITS) {
          offsetValue += 8;
        }
        return offsetValue + 8 <= endExtraField ? getBigUint64(directoryView, offsetValue) : UNDEFINED_VALUE;
      }
      offsetExtraField += 4 + size;
    }
    return UNDEFINED_VALUE;
  }
  function readDigitalSignature(signatureRecordArray) {
    if (signatureRecordArray.length >= 6) {
      const signatureRecordView = getDataView(signatureRecordArray);
      if (getUint32(signatureRecordView, 0) == DIGITAL_SIGNATURE_RECORD_SIGNATURE) {
        const signatureDataLength = getUint16(signatureRecordView, 4);
        if (6 + signatureDataLength <= signatureRecordArray.length) {
          return new Uint8Array(signatureRecordArray.subarray(6, 6 + signatureDataLength));
        }
      }
    }
  }
  function getEncryptedDirectoryDataLength(directoryEncryptionInfo, declaredDirectoryDataLength, directoryDataLength) {
    const encryptedDirectoryDataLength = directoryEncryptionInfo && directoryEncryptionInfo.compressedSize ? directoryEncryptionInfo.compressedSize : declaredDirectoryDataLength;
    return encryptedDirectoryDataLength > 0 && encryptedDirectoryDataLength <= directoryDataLength ? encryptedDirectoryDataLength : directoryDataLength;
  }
  function getDirectoryEncryptionInfo(rawExtensibleData) {
    const directoryEncryptionInfo = { rawExtensibleData };
    const extensibleDataView = getDataView(rawExtensibleData);
    if (rawExtensibleData.length >= 28 && hasSafeUint64(extensibleDataView, 2) && hasSafeUint64(extensibleDataView, 10)) {
      const hashDataLength = getUint16(extensibleDataView, 26);
      Object.assign(directoryEncryptionInfo, {
        compressionMethod: getUint16(extensibleDataView, 0),
        compressedSize: getBigUint64(extensibleDataView, 2),
        uncompressedSize: getBigUint64(extensibleDataView, 10),
        encryptionAlgorithm: getUint16(extensibleDataView, 18),
        bitLength: getUint16(extensibleDataView, 20),
        flags: getUint16(extensibleDataView, 22),
        hashAlgorithm: getUint16(extensibleDataView, 24),
        hashData: rawExtensibleData.subarray(28, 28 + hashDataLength)
      });
    }
    return directoryEncryptionInfo;
  }
  async function readLocalHeader(zipEntry, fileEntry, options) {
    if (zipEntry.zip64ExtraFieldMissing) {
      throw new Error(ERR_EXTRAFIELD_ZIP64_NOT_FOUND);
    }
    const { reader, diskNumberStart, offset } = zipEntry;
    const localDirectory = fileEntry.localDirectory = {};
    const warnings = fileEntry.warnings = [];
    const localHeaderOffset = getDiskOffset(reader, diskNumberStart) + offset;
    const dataArray = await readUint8Array(reader, localHeaderOffset, HEADER_SIZE);
    const dataView = getDataView(dataArray);
    if (dataArray.length < HEADER_SIZE || getUint32(dataView, 0) != LOCAL_FILE_HEADER_SIGNATURE) {
      throw new Error(ERR_LOCAL_FILE_HEADER_NOT_FOUND);
    }
    readCommonHeader(localDirectory, dataView, 4);
    const {
      extraFieldLength,
      filenameLength
    } = localDirectory;
    localDirectory.dataOffset = localHeaderOffset + HEADER_SIZE + filenameLength + extraFieldLength;
    const checkLocalDirectoryOption = getOptionValue(zipEntry, options, OPTION_CHECK_LOCAL_DIRECTORY);
    const entryStrictness = getStrictness(options, zipEntry.options);
    const checkLocalDirectory = getCheckLocalDirectory(checkLocalDirectoryOption, entryStrictness);
    const checkLocalFilenameOption = getOptionValue(zipEntry, options, OPTION_CHECK_LOCAL_FILENAME);
    const checkLocalFilename = getCheckLocalFilename(
      checkLocalFilenameOption === UNDEFINED_VALUE ? checkLocalDirectoryOption : checkLocalFilenameOption,
      entryStrictness
    );
    let rawLocalFilename = EMPTY_UINT8_ARRAY;
    if (checkLocalFilename && (filenameLength || extraFieldLength)) {
      const trailingDataArray = await readUint8Array(reader, localHeaderOffset + HEADER_SIZE, filenameLength + extraFieldLength);
      rawLocalFilename = trailingDataArray.subarray(0, filenameLength);
      localDirectory.rawExtraField = trailingDataArray.subarray(filenameLength);
    } else {
      localDirectory.rawExtraField = extraFieldLength ? await readUint8Array(reader, localHeaderOffset + HEADER_SIZE + filenameLength, extraFieldLength) : EMPTY_UINT8_ARRAY;
    }
    if (checkLocalFilename) {
      localDirectory.rawFilename = rawLocalFilename;
    }
    if (readCommonFooter(zipEntry, localDirectory, dataView, 4, true)) {
      addWarning(warnings, WARNING_MALFORMED_EXTRA_FIELD);
    }
    validateLocalDirectory(zipEntry, localDirectory, rawLocalFilename, checkLocalFilename, checkLocalDirectory ? UNDEFINED_VALUE : warnings);
    const { lastAccessDate, creationDate, uid, gid } = localDirectory;
    if (lastAccessDate && fileEntry.lastAccessDate === UNDEFINED_VALUE) {
      fileEntry.lastAccessDate = lastAccessDate;
    }
    if (creationDate && fileEntry.creationDate === UNDEFINED_VALUE) {
      fileEntry.creationDate = creationDate;
    }
    if (uid !== UNDEFINED_VALUE && fileEntry.uid === UNDEFINED_VALUE) {
      fileEntry.uid = uid;
    }
    if (gid !== UNDEFINED_VALUE && fileEntry.gid === UNDEFINED_VALUE) {
      fileEntry.gid = gid;
    }
    return { offset: localHeaderOffset, checkLocalDirectory, localDirectory, warnings };
  }
  function readCommonHeader(directory, dataView, offset) {
    const rawBitFlag = directory.rawBitFlag = getUint16(dataView, offset + 2);
    const encrypted = (rawBitFlag & BITFLAG_ENCRYPTED) == BITFLAG_ENCRYPTED;
    const rawLastModDate = getUint32(dataView, offset + 6);
    Object.assign(directory, {
      encrypted,
      version: getUint16(dataView, offset),
      bitFlag: {
        level: (rawBitFlag & BITFLAG_LEVEL) >> 1,
        dataDescriptor: (rawBitFlag & BITFLAG_DATA_DESCRIPTOR) == BITFLAG_DATA_DESCRIPTOR,
        strongEncryption: Boolean(rawBitFlag & BITFLAG_STRONG_ENCRYPTION),
        languageEncodingFlag: (rawBitFlag & BITFLAG_LANG_ENCODING_FLAG) == BITFLAG_LANG_ENCODING_FLAG
      },
      rawLastModDate,
      lastModDate: getDate(rawLastModDate),
      filenameLength: getUint16(dataView, offset + 22),
      extraFieldLength: getUint16(dataView, offset + 24)
    });
  }
  function readCommonFooter(fileEntry, directory, dataView, offset, localDirectory) {
    const { rawExtraField } = directory;
    const extraField = directory.extraField = /* @__PURE__ */ new Map();
    const rawExtraFieldView = getDataView(rawExtraField);
    let offsetExtraField = 0;
    let malformedExtraField = false;
    try {
      while (offsetExtraField < rawExtraField.length) {
        const type = getUint16(rawExtraFieldView, offsetExtraField);
        const size = getUint16(rawExtraFieldView, offsetExtraField + 2);
        extraField.set(type, {
          type,
          data: rawExtraField.slice(offsetExtraField + 4, offsetExtraField + 4 + size)
        });
        offsetExtraField += 4 + size;
      }
    } catch {
      malformedExtraField = true;
    }
    if (offsetExtraField > rawExtraField.length) {
      malformedExtraField = true;
    }
    const compressionMethod = getUint16(dataView, offset + 4);
    Object.assign(directory, {
      signature: getUint32(dataView, offset + HEADER_OFFSET_SIGNATURE),
      crc32: getUint32(dataView, offset + HEADER_OFFSET_SIGNATURE),
      compressedSize: getUint32(dataView, offset + HEADER_OFFSET_COMPRESSED_SIZE),
      uncompressedSize: getUint32(dataView, offset + HEADER_OFFSET_UNCOMPRESSED_SIZE)
    });
    const extraFieldZip64 = extraField.get(EXTRAFIELD_TYPE_ZIP64);
    let extraFieldZip64Missing;
    if (extraFieldZip64) {
      if (!readExtraFieldZip64(extraFieldZip64, directory, localDirectory)) {
        malformedExtraField = true;
      }
      directory.extraFieldZip64 = extraFieldZip64;
    } else if (ZIP64_PROPERTIES.some(([propertyName, max]) => directory[propertyName] == max)) {
      if (localDirectory) {
        malformedExtraField = true;
      } else {
        extraFieldZip64Missing = true;
      }
    }
    const extraFieldUnicodePath = extraField.get(EXTRAFIELD_TYPE_UNICODE_PATH);
    if (extraFieldUnicodePath) {
      readExtraFieldUnicode(extraFieldUnicodePath, PROPERTY_NAME_FILENAME, PROPERTY_NAME_RAW_FILENAME, directory, fileEntry);
      directory.extraFieldUnicodePath = extraFieldUnicodePath;
    }
    const extraFieldUnicodeComment = extraField.get(EXTRAFIELD_TYPE_UNICODE_COMMENT);
    if (extraFieldUnicodeComment) {
      readExtraFieldUnicode(extraFieldUnicodeComment, PROPERTY_NAME_COMMENT, PROPERTY_NAME_RAW_COMMENT, directory, fileEntry);
      directory.extraFieldUnicodeComment = extraFieldUnicodeComment;
    }
    const extraFieldAES = extraField.get(EXTRAFIELD_TYPE_AES);
    if (extraFieldAES && (compressionMethod == COMPRESSION_METHOD_AES || directory.encrypted) && extraFieldAES.data.length >= 7) {
      readExtraFieldAES(extraFieldAES, directory, compressionMethod);
      directory.extraFieldAES = extraFieldAES;
    } else {
      if (extraFieldAES) {
        malformedExtraField = true;
      }
      directory.compressionMethod = compressionMethod;
    }
    const extraFieldPkwareUnix = extraField.get(EXTRAFIELD_TYPE_PKWARE_UNIX);
    if (extraFieldPkwareUnix) {
      readExtraFieldUnixDates(extraFieldPkwareUnix, directory);
      directory.extraFieldPkwareUnix = extraFieldPkwareUnix;
    }
    const extraFieldUnixType1 = extraField.get(EXTRAFIELD_TYPE_UNIX_TYPE1);
    if (extraFieldUnixType1) {
      readExtraFieldUnixDates(extraFieldUnixType1, directory);
      directory.extraFieldUnixType1 = extraFieldUnixType1;
    }
    const extraFieldExtendedTimestamp = extraField.get(EXTRAFIELD_TYPE_EXTENDED_TIMESTAMP);
    if (extraFieldExtendedTimestamp) {
      readExtraFieldExtendedTimestamp(extraFieldExtendedTimestamp, directory, localDirectory);
      directory.extraFieldExtendedTimestamp = extraFieldExtendedTimestamp;
    }
    const extraFieldNTFS = extraField.get(EXTRAFIELD_TYPE_NTFS);
    if (extraFieldNTFS) {
      readExtraFieldNTFS(extraFieldNTFS, directory);
      directory.extraFieldNTFS = extraFieldNTFS;
    }
    const extraFieldInfoZip = extraField.get(EXTRAFIELD_TYPE_INFOZIP);
    let unixIdsRead;
    if (extraFieldInfoZip) {
      unixIdsRead = readExtraFieldUnix(extraFieldInfoZip, directory, true);
      directory.extraFieldInfoZip = extraFieldInfoZip;
    }
    const extraFieldUnix = extraField.get(EXTRAFIELD_TYPE_UNIX);
    if (extraFieldUnix) {
      readExtraFieldUnix(extraFieldUnix, unixIdsRead ? {} : directory, false);
      directory.extraFieldUnix = extraFieldUnix;
    }
    const extraFieldUSDZ = extraField.get(EXTRAFIELD_TYPE_USDZ);
    if (extraFieldUSDZ) {
      directory.extraFieldUSDZ = extraFieldUSDZ;
    }
    if (extraFieldZip64Missing) {
      throw new Error(ERR_EXTRAFIELD_ZIP64_NOT_FOUND);
    }
    return malformedExtraField;
  }
  function readExtraFieldZip64(extraFieldZip64, directory, localDirectory) {
    directory.zip64 = true;
    const extraFieldView = getDataView(extraFieldZip64.data);
    const missingProperties = ZIP64_PROPERTIES.filter(([propertyName, max]) => directory[propertyName] == max);
    const requiredLength = missingProperties.reduce((length, [, max]) => length + ZIP64_EXTRACTION[max].bytes, 0);
    if (extraFieldZip64.data.length < requiredLength) {
      if (localDirectory) {
        return false;
      }
      throw new Error(ERR_EXTRAFIELD_ZIP64_NOT_FOUND);
    }
    const values = [];
    try {
      for (let indexMissingProperty = 0, offset = 0; indexMissingProperty < missingProperties.length; indexMissingProperty++) {
        const [, max] = missingProperties[indexMissingProperty];
        const extraction = ZIP64_EXTRACTION[max];
        values.push(extraction.getValue(extraFieldView, offset));
        offset += extraction.bytes;
      }
    } catch (error) {
      if (localDirectory) {
        return false;
      }
      throw error;
    }
    missingProperties.forEach(([propertyName], indexMissingProperty) => {
      directory[propertyName] = extraFieldZip64[propertyName] = values[indexMissingProperty];
    });
    return true;
  }
  function readExtraFieldUnicode(extraFieldUnicode, propertyName, rawPropertyName, directory, fileEntry) {
    if (extraFieldUnicode.data.length < 5) {
      extraFieldUnicode.valid = false;
      return;
    }
    const extraFieldView = getDataView(extraFieldUnicode.data);
    const computedCrc32 = new Crc32();
    computedCrc32.append(fileEntry[rawPropertyName]);
    const computedCrc32View = getDataView(new Uint8Array(4));
    computedCrc32View.setUint32(0, computedCrc32.get(), true);
    const nameCrc32 = getUint32(extraFieldView, 1);
    const version2 = getUint8(extraFieldView, 0);
    Object.assign(extraFieldUnicode, {
      version: version2,
      [propertyName]: decodeText(extraFieldUnicode.data.subarray(5)),
      valid: version2 == 1 && !fileEntry.bitFlag.languageEncodingFlag && nameCrc32 == getUint32(computedCrc32View, 0)
    });
    if (extraFieldUnicode.valid) {
      directory[propertyName] = extraFieldUnicode[propertyName];
      directory[propertyName + PROPERTY_NAME_UTF8_SUFFIX] = true;
    }
  }
  function readExtraFieldAES(extraFieldAES, directory, compressionMethod) {
    const extraFieldView = getDataView(extraFieldAES.data);
    const strength = getUint8(extraFieldView, 4);
    Object.assign(extraFieldAES, {
      vendorVersion: getUint8(extraFieldView, 0),
      vendorId: getUint8(extraFieldView, 2),
      strength,
      originalCompressionMethod: compressionMethod,
      compressionMethod: getUint16(extraFieldView, 5)
    });
    directory.compressionMethod = extraFieldAES.compressionMethod;
    if (extraFieldAES.vendorVersion != VENDOR_VERSION_AE_1) {
      directory.crc32 = UNDEFINED_VALUE;
    }
  }
  function readExtraFieldNTFS(extraFieldNTFS, directory) {
    const extraFieldView = getDataView(extraFieldNTFS.data);
    let offsetExtraField = 4;
    let tag1Data;
    try {
      while (offsetExtraField < extraFieldNTFS.data.length && !tag1Data) {
        const tagValue = getUint16(extraFieldView, offsetExtraField);
        const attributeSize = getUint16(extraFieldView, offsetExtraField + 2);
        if (tagValue == EXTRAFIELD_TYPE_NTFS_TAG1) {
          tag1Data = extraFieldNTFS.data.slice(offsetExtraField + 4, offsetExtraField + 4 + attributeSize);
        }
        offsetExtraField += 4 + attributeSize;
      }
    } catch {
    }
    if (tag1Data && tag1Data.length == 24) {
      const tag1View = getDataView(tag1Data);
      const rawLastModDate = tag1View.getBigUint64(0, true);
      const rawLastAccessDate = tag1View.getBigUint64(8, true);
      const rawCreationDate = tag1View.getBigUint64(16, true);
      Object.assign(extraFieldNTFS, {
        rawLastModDate,
        rawLastAccessDate,
        rawCreationDate
      });
      const extraFieldData = {};
      [
        [PROPERTY_NAME_LAST_MODIFICATION_DATE, rawLastModDate],
        [PROPERTY_NAME_LAST_ACCESS_DATE, rawLastAccessDate],
        [PROPERTY_NAME_CREATION_DATE, rawCreationDate]
      ].forEach(([propertyName, rawDate]) => {
        if (!UNSET_NTFS_TIMES.includes(rawDate)) {
          extraFieldData[propertyName] = getDateNTFS(rawDate);
        }
      });
      Object.assign(extraFieldNTFS, extraFieldData);
      Object.assign(directory, extraFieldData, { rawLastAccessDate, rawCreationDate });
    }
  }
  function readExtraFieldUnixDates(extraField, directory) {
    if (extraField.data.length < 8) {
      return;
    }
    const extraFieldView = getDataView(extraField.data);
    const lastAccessDate = new Date((getUint32(extraFieldView, 0) | 0) * 1e3);
    const lastModDate = new Date((getUint32(extraFieldView, 4) | 0) * 1e3);
    const extraFieldData = { lastAccessDate, lastModDate };
    if (extraField.data.length >= 12) {
      extraFieldData.uid = getUint16(extraFieldView, 8);
      extraFieldData.gid = getUint16(extraFieldView, 10);
    }
    Object.assign(extraField, extraFieldData);
    Object.assign(directory, extraFieldData);
  }
  function readExtraFieldUnix(extraField, directory, isInfoZip) {
    try {
      const view = getDataView(extraField.data);
      let uid, gid;
      if (isInfoZip) {
        let offset = 0;
        const version2 = getUint8(view, offset++);
        const uidSize = getUint8(view, offset++);
        uid = unpackUnixId(extraField.data.subarray(offset, offset + uidSize));
        offset += uidSize;
        const gidSize = getUint8(view, offset++);
        gid = unpackUnixId(extraField.data.subarray(offset, offset + gidSize));
        Object.assign(extraField, { version: version2, uid, gid });
      } else if (extraField.data.length >= 4) {
        uid = getUint16(view, 0);
        gid = getUint16(view, 2);
        Object.assign(extraField, { uid, gid });
      }
      if (uid !== UNDEFINED_VALUE) {
        directory.uid = uid;
      }
      if (gid !== UNDEFINED_VALUE) {
        directory.gid = gid;
      }
      return uid !== UNDEFINED_VALUE || gid !== UNDEFINED_VALUE;
    } catch {
    }
  }
  function unpackUnixId(bytes) {
    const buffer = new Uint8Array(4);
    buffer.set(bytes, 0);
    const view = new DataView(buffer.buffer, buffer.byteOffset, 4);
    return view.getUint32(0, true);
  }
  function readExtraFieldExtendedTimestamp(extraFieldExtendedTimestamp, directory, localDirectory) {
    if (!extraFieldExtendedTimestamp.data.length) {
      return;
    }
    const extraFieldView = getDataView(extraFieldExtendedTimestamp.data);
    const flags = getUint8(extraFieldView, 0);
    const timeProperties = [];
    const timeRawProperties = [];
    if (localDirectory) {
      if ((flags & 1) == 1) {
        timeProperties.push(PROPERTY_NAME_LAST_MODIFICATION_DATE);
        timeRawProperties.push(PROPERTY_NAME_RAW_LAST_MODIFICATION_DATE);
      }
      if ((flags & 2) == 2) {
        timeProperties.push(PROPERTY_NAME_LAST_ACCESS_DATE);
        timeRawProperties.push(PROPERTY_NAME_RAW_LAST_ACCESS_DATE);
      }
      if ((flags & 4) == 4) {
        timeProperties.push(PROPERTY_NAME_CREATION_DATE);
        timeRawProperties.push(PROPERTY_NAME_RAW_CREATION_DATE);
      }
    } else if (extraFieldExtendedTimestamp.data.length >= 5) {
      timeProperties.push(PROPERTY_NAME_LAST_MODIFICATION_DATE);
      timeRawProperties.push(PROPERTY_NAME_RAW_LAST_MODIFICATION_DATE);
    }
    let offset = 1;
    timeProperties.forEach((propertyName, indexProperty) => {
      if (extraFieldExtendedTimestamp.data.length >= offset + 4) {
        const time = getUint32(extraFieldView, offset);
        directory[propertyName] = extraFieldExtendedTimestamp[propertyName] = new Date((time | 0) * 1e3);
        const rawPropertyName = timeRawProperties[indexProperty];
        extraFieldExtendedTimestamp[rawPropertyName] = time;
      }
      offset += 4;
    });
  }
  function createReadRanges() {
    return { indexes: /* @__PURE__ */ new Set(), sortedRanges: [], pendingRanges: [] };
  }
  async function detectOverlappingEntry({
    reader,
    fileEntry,
    index,
    offset,
    crc32,
    compressedSize,
    uncompressedSize,
    dataOffset,
    dataDescriptor,
    extraFieldZip64,
    readRanges
  }) {
    let dataDescriptorLength = 0;
    if (dataDescriptor) {
      const zip64 = Boolean(extraFieldZip64);
      const localDataDescriptor = await readLocalDataDescriptor(reader, dataOffset + compressedSize, { crc32, compressedSize, uncompressedSize, zip64 });
      if (localDataDescriptor) {
        fileEntry.localDirectory.dataDescriptor = localDataDescriptor;
        dataDescriptorLength = getDataDescriptorLength(localDataDescriptor.zip64, localDataDescriptor.signature);
      } else {
        dataDescriptorLength = getDataDescriptorLength(zip64, false);
      }
    }
    const range = {
      start: offset,
      end: dataOffset + compressedSize + dataDescriptorLength,
      fileEntry
    };
    const { indexes, sortedRanges, pendingRanges } = readRanges;
    if (!indexes.has(index)) {
      const overlappingRange = findOverlappingRange(sortedRanges, range) || pendingRanges.find((otherRange) => rangesOverlap(range, otherRange));
      if (overlappingRange) {
        const error = new Error(ERR_OVERLAPPING_ENTRY);
        error.overlappingEntry = overlappingRange.fileEntry;
        throw error;
      }
      indexes.add(index);
      pendingRanges.push(range);
      if (pendingRanges.length * pendingRanges.length > sortedRanges.length) {
        pendingRanges.sort((range2, otherRange) => range2.start - otherRange.start);
        readRanges.sortedRanges = mergeRanges(sortedRanges, pendingRanges);
        pendingRanges.length = 0;
      }
    }
  }
  function findOverlappingRange(sortedRanges, range) {
    let low = 0;
    let high = sortedRanges.length;
    while (low < high) {
      const middle = low + high >>> 1;
      if (sortedRanges[middle].start < range.start) {
        low = middle + 1;
      } else {
        high = middle;
      }
    }
    const previousRange = sortedRanges[low - 1];
    const nextRange = sortedRanges[low];
    if (previousRange && rangesOverlap(range, previousRange)) {
      return previousRange;
    }
    if (nextRange && rangesOverlap(range, nextRange)) {
      return nextRange;
    }
  }
  function rangesOverlap(range, otherRange) {
    return range.start < otherRange.end && otherRange.start < range.end;
  }
  function mergeRanges(sortedRanges, pendingRanges) {
    const mergedRanges = [];
    let indexSorted = 0;
    let indexPending = 0;
    while (indexSorted < sortedRanges.length || indexPending < pendingRanges.length) {
      if (indexPending == pendingRanges.length || indexSorted < sortedRanges.length && sortedRanges[indexSorted].start < pendingRanges[indexPending].start) {
        mergedRanges.push(sortedRanges[indexSorted++]);
      } else {
        mergedRanges.push(pendingRanges[indexPending++]);
      }
    }
    return mergedRanges;
  }
  async function readLocalDataDescriptor(reader, offset, { crc32, compressedSize, uncompressedSize, zip64 }) {
    const maxLength = DATA_DESCRIPTOR_RECORD_ZIP_64_LENGTH + DATA_DESCRIPTOR_RECORD_SIGNATURE_LENGTH;
    const length = Math.min(maxLength, Math.max(0, reader.size - offset));
    const dataDescriptorArray = length ? await readUint8Array(reader, offset, length) : EMPTY_UINT8_ARRAY;
    const dataDescriptorView = getDataView(dataDescriptorArray);
    const candidates2 = [[zip64, true], [zip64, false], [!zip64, true], [!zip64, false]].map(([zip64Layout, signature]) => readDataDescriptor(dataDescriptorView, zip64Layout, signature)).filter((candidate) => candidate && candidate.compressedSize == compressedSize && candidate.uncompressedSize == uncompressedSize);
    return candidates2.find((candidate) => candidate.crc32 == crc32) || candidates2[0] || readDataDescriptor(dataDescriptorView, zip64, true) || readDataDescriptor(dataDescriptorView, zip64, false);
  }
  async function getEntryDataDescriptorLength(reader, offset, { crc32, compressedSize, uncompressedSize, extraFieldZip64 }) {
    const dataDescriptor = await readLocalDataDescriptor(reader, offset, { crc32, compressedSize, uncompressedSize, zip64: Boolean(extraFieldZip64) });
    if (dataDescriptor && dataDescriptor.compressedSize == compressedSize && dataDescriptor.uncompressedSize == uncompressedSize) {
      return getDataDescriptorLength(dataDescriptor.zip64, dataDescriptor.signature);
    }
  }
  function readDataDescriptor(dataDescriptorView, zip64, signature) {
    const offset = signature ? DATA_DESCRIPTOR_RECORD_SIGNATURE_LENGTH : 0;
    if (dataDescriptorView.byteLength < getDataDescriptorLength(zip64, signature) || signature && getUint32(dataDescriptorView, 0) != DATA_DESCRIPTOR_RECORD_SIGNATURE) {
      return UNDEFINED_VALUE;
    }
    const crc32 = getUint32(dataDescriptorView, offset);
    let compressedSize;
    let uncompressedSize;
    try {
      if (zip64) {
        compressedSize = getBigUint64(dataDescriptorView, offset + 4);
        uncompressedSize = getBigUint64(dataDescriptorView, offset + 12);
      } else {
        compressedSize = getUint32(dataDescriptorView, offset + 4);
        uncompressedSize = getUint32(dataDescriptorView, offset + 8);
      }
    } catch {
      return UNDEFINED_VALUE;
    }
    return { signature, zip64, crc32, compressedSize, uncompressedSize };
  }
  function getDataDescriptorLength(zip64, signature) {
    return (zip64 ? DATA_DESCRIPTOR_RECORD_ZIP_64_LENGTH : DATA_DESCRIPTOR_RECORD_LENGTH) + (signature ? DATA_DESCRIPTOR_RECORD_SIGNATURE_LENGTH : 0);
  }
  function getDiskOffset(reader, diskNumber) {
    return reader.getDiskOffset ? reader.getDiskOffset(diskNumber) : 0;
  }
  async function startsWithSplitZipSignature(reader) {
    return await getFirstSignature(reader) == SPLIT_ZIP_FILE_SIGNATURE;
  }
  async function startsWithSplitZipMarker(reader) {
    const signature = await getFirstSignature(reader);
    return signature == SPLIT_ZIP_FILE_SIGNATURE || signature == TEMPORARY_SPLIT_ZIP_FILE_SIGNATURE;
  }
  async function getFirstSignature(reader) {
    const signatureArray = await readUint8Array(reader, 0, SPLIT_ZIP_FILE_SIGNATURE_LENGTH);
    return getUint32(getDataView(signatureArray));
  }
  function isStrictnessValue(value) {
    return value === STRICTNESS_STRICT || value === STRICTNESS_BALANCED || value === STRICTNESS_TOLERANT;
  }
  function getDecodableOutputSize(outputSize, compressedSize, compressed) {
    return Math.min(outputSize, compressed ? compressedSize * MAX_DEFLATE_EXPANSION_RATIO : compressedSize);
  }
  function getStrictness(options, inheritedOptions) {
    return resolveStrictness(options, resolveStrictness(inheritedOptions, STRICTNESS_BALANCED));
  }
  function resolveStrictness(options, inheritedStrictness) {
    const strictness = options[OPTION_STRICTNESS];
    if (strictness !== UNDEFINED_VALUE) {
      if (!isStrictnessValue(strictness)) {
        throw new Error(ERR_INVALID_STRICTNESS);
      }
      return strictness;
    }
    const checkAmbiguity = options[OPTION_CHECK_AMBIGUITY];
    if (checkAmbiguity === UNDEFINED_VALUE) {
      return inheritedStrictness;
    }
    if (checkAmbiguity) {
      return STRICTNESS_STRICT;
    }
    return inheritedStrictness == STRICTNESS_TOLERANT ? STRICTNESS_TOLERANT : STRICTNESS_BALANCED;
  }
  function getCheckLocalDirectory(checkLocalDirectory, strictness) {
    if (checkLocalDirectory === UNDEFINED_VALUE) {
      return strictness != STRICTNESS_TOLERANT;
    }
    return Boolean(checkLocalDirectory);
  }
  function getCheckLocalFilename(checkLocalFilename, strictness) {
    if (checkLocalFilename === UNDEFINED_VALUE) {
      return strictness == STRICTNESS_STRICT;
    }
    return Boolean(checkLocalFilename);
  }
  function getFilenameValidation(filenameValidation, strictness) {
    if (filenameValidation === UNDEFINED_VALUE) {
      return strictness;
    }
    if (!isStrictnessValue(filenameValidation)) {
      throw new Error(ERR_INVALID_FILENAME_VALIDATION);
    }
    return filenameValidation;
  }
  function isUnsafeFilename(filename, filenameValidation) {
    if (filenameValidation == STRICTNESS_TOLERANT) {
      return false;
    }
    const pathParts = filename.split("/");
    if (pathParts.length > 1 && pathParts[pathParts.length - 1] === "") {
      pathParts.pop();
    }
    if (PARENT_DIRECTORY_REGEXP.test(filename) || filename.startsWith("/") || filename.startsWith("\\") || DRIVE_LETTER_REGEXP.test(filename)) {
      return true;
    }
    return filenameValidation == STRICTNESS_STRICT && (pathParts.some((pathPart) => DOTS_AND_SPACES_REGEXP.test(pathPart)) || filename.includes("\0"));
  }
  function getMaxAppendedDataSize(maxAppendedDataSize, strictness) {
    if (maxAppendedDataSize !== UNDEFINED_VALUE) {
      const size = toNumber(maxAppendedDataSize);
      if (typeof size != NUMBER_TYPE || Number.isNaN(size) || size < 0) {
        throw new Error(ERR_INVALID_MAX_APPENDED_DATA_SIZE);
      }
      return size;
    }
    if (strictness == STRICTNESS_STRICT) {
      return 0;
    }
    if (strictness == STRICTNESS_TOLERANT) {
      return Infinity;
    }
    return MAX_16_BITS;
  }
  async function findEndOfCentralDirectory(reader, rejectAmbiguous, maxAppendedDataSize) {
    const { size } = reader;
    const anchoredLength = Math.min(size, END_OF_CENTRAL_DIR_LENGTH + MAX_16_BITS);
    const remoteProbeBudget = { remaining: MAX_END_OF_CENTRAL_DIR_PROBES };
    let endOfDirectoryInfo;
    let plausibleEndOfDirectoryInfo;
    let endOfDirectoryReachingEndCount = 0;
    for await (const [anchoredView, anchoredOffset, anchoredArray, indexByte, offset] of scanEndOfCentralDirectory(reader, anchoredLength)) {
      const commentLength = getUint16(anchoredView, indexByte + 20);
      if (offset + END_OF_CENTRAL_DIR_LENGTH + commentLength == size) {
        const reachability = await getCentralDirectoryReachability(reader, anchoredView, anchoredOffset, indexByte, offset, size, remoteProbeBudget);
        if (reachability == CENTRAL_DIRECTORY_REACHABLE) {
          if (!endOfDirectoryInfo) {
            endOfDirectoryInfo = getEndOfCentralDirectoryInfo(anchoredArray, indexByte, offset);
          }
          endOfDirectoryReachingEndCount++;
          if (!rejectAmbiguous || endOfDirectoryReachingEndCount > 1) {
            break;
          }
        } else if (reachability == CENTRAL_DIRECTORY_PLAUSIBLE && !plausibleEndOfDirectoryInfo) {
          plausibleEndOfDirectoryInfo = getEndOfCentralDirectoryInfo(anchoredArray, indexByte, offset);
        }
      }
    }
    if (!endOfDirectoryInfo) {
      endOfDirectoryInfo = plausibleEndOfDirectoryInfo;
    }
    if (!endOfDirectoryInfo) {
      endOfDirectoryInfo = await seekEndOfCentralDirectory(reader, maxAppendedDataSize, remoteProbeBudget);
    }
    return { endOfDirectoryInfo, endOfDirectoryReachingEndCount };
  }
  async function seekEndOfCentralDirectory(reader, maxAppendedDataSize, remoteProbeBudget) {
    const { size } = reader;
    const searchLength = Math.min(size, maxAppendedDataSize == Infinity ? size : END_OF_CENTRAL_DIR_LENGTH + MAX_16_BITS + maxAppendedDataSize);
    let firstSignatureInfo, plausibleInfo;
    for await (const [searchView, searchOffset, searchArray, indexByte, offset] of scanEndOfCentralDirectory(reader, searchLength)) {
      const record = getEndOfCentralDirectoryInfo(searchArray, indexByte, offset);
      if (!firstSignatureInfo) {
        firstSignatureInfo = record;
      }
      const reachability = await getCentralDirectoryReachability(reader, searchView, searchOffset, indexByte, offset, size, remoteProbeBudget);
      if (reachability == CENTRAL_DIRECTORY_REACHABLE) {
        return record;
      }
      if (reachability == CENTRAL_DIRECTORY_PLAUSIBLE && !plausibleInfo) {
        plausibleInfo = record;
      }
    }
    return plausibleInfo || firstSignatureInfo;
  }
  async function* scanEndOfCentralDirectory(reader, scanLength) {
    const scanOffset = reader.size - scanLength;
    const scanArray = await readUint8Array(reader, scanOffset, scanLength);
    const scanView = getDataView(scanArray);
    for (let indexByte = scanArray.length - END_OF_CENTRAL_DIR_LENGTH; indexByte >= 0; indexByte--) {
      if (getUint32(scanView, indexByte) == END_OF_CENTRAL_DIR_SIGNATURE) {
        yield [scanView, scanOffset, scanArray, indexByte, scanOffset + indexByte];
      }
    }
  }
  function getEndOfCentralDirectoryInfo(scanArray, indexByte, offset) {
    return { offset, buffer: new Uint8Array(scanArray.subarray(indexByte, indexByte + END_OF_CENTRAL_DIR_LENGTH)).buffer };
  }
  async function getCentralDirectoryReachability(reader, view, anchoredOffset, indexByte, offset, size, remoteProbeBudget) {
    const filesLength = getUint16(view, indexByte + 10);
    const directoryDataLength = getUint32(view, indexByte + 12);
    const directoryDataOffset = getUint32(view, indexByte + 16);
    if (filesLength == MAX_16_BITS || directoryDataLength == MAX_32_BITS || directoryDataOffset == MAX_32_BITS) {
      const locatorSignature = await readSignature(reader, view, anchoredOffset, offset - ZIP64_END_OF_CENTRAL_DIR_LOCATOR_LENGTH, size, remoteProbeBudget);
      return locatorSignature == ZIP64_END_OF_CENTRAL_DIR_LOCATOR_SIGNATURE ? CENTRAL_DIRECTORY_REACHABLE : CENTRAL_DIRECTORY_UNREACHABLE;
    }
    if (!filesLength && !directoryDataLength) {
      return CENTRAL_DIRECTORY_PLAUSIBLE;
    }
    const directoryDiskNumber = getUint16(view, indexByte + 6);
    for (const centralDirectoryOffset of [offset - directoryDataLength, getDiskOffset(reader, directoryDiskNumber) + directoryDataOffset]) {
      if (await readSignature(reader, view, anchoredOffset, centralDirectoryOffset, size, remoteProbeBudget) == CENTRAL_FILE_HEADER_SIGNATURE) {
        return CENTRAL_DIRECTORY_REACHABLE;
      }
    }
    return CENTRAL_DIRECTORY_UNREACHABLE;
  }
  async function readSignature(reader, view, anchoredOffset, signatureOffset, size, remoteProbeBudget) {
    if (signatureOffset < 0 || signatureOffset + 4 > size) {
      return UNDEFINED_VALUE;
    }
    if (signatureOffset >= anchoredOffset) {
      return getUint32(view, signatureOffset - anchoredOffset);
    }
    if (remoteProbeBudget.remaining > 0) {
      remoteProbeBudget.remaining--;
      const signatureArray = await readUint8Array(reader, signatureOffset, 4);
      return getUint32(getDataView(signatureArray), 0);
    }
    return UNDEFINED_VALUE;
  }
  function validateLocalDirectory(zipEntry, localDirectory, rawLocalFilename, checkLocalFilename, warnings) {
    const { rawFilename } = zipEntry;
    const reject = !warnings;
    const maskedLocalDirectory = zipEntry.decryptedDirectory && (localDirectory.rawBitFlag & BITFLAG_MASKED_LOCAL_HEADERS) == BITFLAG_MASKED_LOCAL_HEADERS;
    if (checkLocalFilename && !maskedLocalDirectory && (rawLocalFilename.length != rawFilename.length || rawLocalFilename.some((byteValue, indexByte) => byteValue != rawFilename[indexByte]))) {
      reportAmbiguity(reject, warnings, WARNING_MISMATCHED_LOCAL_FILE_HEADER_FILENAME);
    }
    if ((localDirectory.rawBitFlag & BITFLAG_AMBIGUITY_MASK) != (zipEntry.rawBitFlag & BITFLAG_AMBIGUITY_MASK)) {
      reportAmbiguity(reject, warnings, WARNING_MISMATCHED_LOCAL_FILE_HEADER_BIT_FLAG);
    }
    if (localDirectory.compressionMethod != zipEntry.compressionMethod) {
      reportAmbiguity(reject, warnings, WARNING_MISMATCHED_LOCAL_FILE_HEADER_COMPRESSION_METHOD);
    }
    if (!localDirectory.bitFlag.dataDescriptor && !maskedLocalDirectory && (localDirectory.crc32 || localDirectory.compressedSize || localDirectory.uncompressedSize) && (localDirectory.crc32 != zipEntry.crc32 || localDirectory.compressedSize != zipEntry.compressedSize || localDirectory.uncompressedSize != zipEntry.uncompressedSize)) {
      reportAmbiguity(reject, warnings, WARNING_MISMATCHED_LOCAL_FILE_HEADER_CRC32_OR_SIZES);
    }
  }
  function validateDataDescriptor(zipEntry, localDirectory, warnings) {
    const { dataDescriptor } = localDirectory;
    const maskedLocalDirectory = zipEntry.decryptedDirectory && (localDirectory.rawBitFlag & BITFLAG_MASKED_LOCAL_HEADERS) == BITFLAG_MASKED_LOCAL_HEADERS;
    if (dataDescriptor && !maskedLocalDirectory && (zipEntry.crc32 !== UNDEFINED_VALUE && dataDescriptor.crc32 != zipEntry.crc32 || dataDescriptor.compressedSize != zipEntry.compressedSize || dataDescriptor.uncompressedSize != zipEntry.uncompressedSize)) {
      reportAmbiguity(!warnings, warnings, WARNING_MISMATCHED_LOCAL_FILE_HEADER_CRC32_OR_SIZES);
    }
  }
  function reportAmbiguity(reject, warnings, reason) {
    if (reject) {
      throwAmbiguousArchive(reason);
    } else {
      addWarning(warnings, reason);
    }
  }
  function throwAmbiguousArchive(reason) {
    const error = new Error(ERR_AMBIGUOUS_ARCHIVE);
    error.reason = reason;
    throw error;
  }
  function getOptionValue(zipReader, options, name) {
    return options[name] === UNDEFINED_VALUE ? zipReader.options[name] : options[name];
  }
  function getFunctionOptionValue(zipReader, options, name) {
    return checkFunctionOption(getOptionValue(zipReader, options, name));
  }
  function getDate(timeRaw) {
    const date = (timeRaw & 4294901760) >> 16, time = timeRaw & MAX_16_BITS;
    const result = new Date(1980 + ((date & 65024) >> 9), ((date & 480) >> 5) - 1, date & 31, (time & 63488) >> 11, (time & 2016) >> 5, (time & 31) * 2, 0);
    return result < MIN_DATE ? MIN_DATE : result;
  }
  function getDateNTFS(timeRaw) {
    return new Date(Number(timeRaw / BigInt(1e4) - BigInt(116444736e5)));
  }
  function getUint8(view, offset) {
    return view.getUint8(offset);
  }
  function getUint16(view, offset) {
    return view.getUint16(offset, true);
  }
  function getUint32(view, offset) {
    return view.getUint32(offset, true);
  }
  function getBigUint64(view, offset) {
    if (!hasSafeUint64(view, offset)) {
      throw new Error(ERR_UNSUPPORTED_UINT64);
    }
    return Number(view.getBigUint64(offset, true));
  }
  function hasSafeUint64(view, offset) {
    return view.getBigUint64(offset, true) <= MAX_SAFE_UINT64;
  }
  var ERR_BAD_FORMAT, ERR_EOCDR_NOT_FOUND, ERR_EOCDR_LOCATOR_ZIP64_NOT_FOUND, ERR_CENTRAL_DIRECTORY_NOT_FOUND, ERR_ENCRYPTED, ERR_SPLIT_ZIP_FILE, ERR_ENTRY_DATA_OUT_OF_BOUNDS, ERR_AMBIGUOUS_ARCHIVE, ERR_ENCRYPTED_CENTRAL_DIRECTORY, ERR_UNSAFE_FILENAME, ERR_INVALID_STRICTNESS, ERR_INVALID_FILENAME_VALIDATION, ERR_INVALID_MAX_APPENDED_DATA_SIZE, ERR_UNSUPPORTED_UINT64, WARNING_UNSORTED_CENTRAL_DIRECTORY, WARNING_UNKNOWN_VERSION, WARNING_COMPRESSED_PATCHED_DATA, WARNING_MALFORMED_EXTRA_FIELD, WARNING_UNKNOWN_ZIP64_EXTENSIBLE_DATA, WARNING_WRAPPED_ENTRIES_COUNT, WARNING_APPENDED_DATA, WARNING_PREPENDED_DATA, WARNING_PREPENDED_CENTRAL_DIRECTORY, WARNING_TRAILING_CENTRAL_DIRECTORY_DATA, WARNING_MISMATCHED_CENTRAL_DIRECTORY_OFFSET, WARNING_MISSING_ZIP64_EXTRA_FIELD, WARNING_DUPLICATE_FILENAME, WARNING_MISMATCHED_ZIP64_END_OF_CENTRAL_DIRECTORY, WARNING_MULTIPLE_END_OF_CENTRAL_DIRECTORY, WARNING_MISMATCHED_LOCAL_FILE_HEADER_FILENAME, WARNING_MISMATCHED_LOCAL_FILE_HEADER_BIT_FLAG, WARNING_MISMATCHED_LOCAL_FILE_HEADER_COMPRESSION_METHOD, WARNING_MISMATCHED_LOCAL_FILE_HEADER_CRC32_OR_SIZES, MAX_KNOWN_VERSION, CHARSET_UTF8, PROPERTY_NAME_UTF8_SUFFIX, CHARSET_CP437, BITFLAG_AMBIGUITY_MASK, VENDOR_VERSION_AE_1, ZIP64_PROPERTIES, ZIP64_EXTRACTION, MAX_SAFE_UINT64, UNSET_NTFS_TIMES, MAX_END_OF_CENTRAL_DIR_PROBES, MAX_DEFLATE_EXPANSION_RATIO, CENTRAL_DIRECTORY_UNREACHABLE, CENTRAL_DIRECTORY_PLAUSIBLE, CENTRAL_DIRECTORY_REACHABLE, ZipReader, ZipReaderStream, ZipEntry;
  var init_zip_reader = __esm({
    "node_modules/@zip.js/zip.js/lib/core/zip-reader.js"() {
      init_define_AOS_BUNDLED_IMAGES();
      init_constants();
      init_configuration();
      init_codec_registry();
      init_codec_pool();
      init_io();
      init_decode_text();
      init_array();
      init_warnings();
      init_compatible_streams();
      init_error();
      init_crc32();
      init_zip_entry();
      init_options();
      ERR_BAD_FORMAT = "File format is not recognized";
      ERR_EOCDR_NOT_FOUND = "End of central directory not found";
      ERR_EOCDR_LOCATOR_ZIP64_NOT_FOUND = "End of Zip64 central directory locator not found";
      ERR_CENTRAL_DIRECTORY_NOT_FOUND = "Central directory header not found";
      ERR_ENCRYPTED = "File contains encrypted entry";
      ERR_SPLIT_ZIP_FILE = "Split zip file";
      ERR_ENTRY_DATA_OUT_OF_BOUNDS = "Entry data out of bounds";
      ERR_AMBIGUOUS_ARCHIVE = "Ambiguous archive";
      ERR_ENCRYPTED_CENTRAL_DIRECTORY = "Encrypted central directory is not supported";
      ERR_UNSAFE_FILENAME = "Unsafe filename";
      ERR_INVALID_STRICTNESS = "Invalid strictness (must be 'strict', 'balanced' or 'tolerant')";
      ERR_INVALID_FILENAME_VALIDATION = "Invalid filenameValidation (must be 'strict', 'balanced' or 'tolerant')";
      ERR_INVALID_MAX_APPENDED_DATA_SIZE = "Invalid maxAppendedDataSize (must be a number greater than or equal to 0)";
      ERR_UNSUPPORTED_UINT64 = "64-bit value exceeds Number.MAX_SAFE_INTEGER";
      WARNING_UNSORTED_CENTRAL_DIRECTORY = "unsorted central directory";
      WARNING_UNKNOWN_VERSION = "unknown version needed to extract";
      WARNING_COMPRESSED_PATCHED_DATA = "compressed patched data";
      WARNING_MALFORMED_EXTRA_FIELD = "malformed extra field";
      WARNING_UNKNOWN_ZIP64_EXTENSIBLE_DATA = "unknown zip64 extensible data";
      WARNING_WRAPPED_ENTRIES_COUNT = "wrapped entries count";
      WARNING_APPENDED_DATA = "appended data";
      WARNING_PREPENDED_DATA = "prepended data";
      WARNING_PREPENDED_CENTRAL_DIRECTORY = "prepended central directory";
      WARNING_TRAILING_CENTRAL_DIRECTORY_DATA = "trailing central directory data";
      WARNING_MISMATCHED_CENTRAL_DIRECTORY_OFFSET = "mismatched central directory offset";
      WARNING_MISSING_ZIP64_EXTRA_FIELD = "missing zip64 extra field";
      WARNING_DUPLICATE_FILENAME = "duplicate filename";
      WARNING_MISMATCHED_ZIP64_END_OF_CENTRAL_DIRECTORY = "mismatched zip64 end of central directory record";
      WARNING_MULTIPLE_END_OF_CENTRAL_DIRECTORY = "multiple end of central directory records";
      WARNING_MISMATCHED_LOCAL_FILE_HEADER_FILENAME = "mismatched local file header (filename)";
      WARNING_MISMATCHED_LOCAL_FILE_HEADER_BIT_FLAG = "mismatched local file header (general purpose bit flag)";
      WARNING_MISMATCHED_LOCAL_FILE_HEADER_COMPRESSION_METHOD = "mismatched local file header (compression method)";
      WARNING_MISMATCHED_LOCAL_FILE_HEADER_CRC32_OR_SIZES = "mismatched local file header (crc32 or sizes)";
      MAX_KNOWN_VERSION = 63;
      CHARSET_UTF8 = "utf-8";
      PROPERTY_NAME_UTF8_SUFFIX = "UTF8";
      CHARSET_CP437 = "cp437";
      BITFLAG_AMBIGUITY_MASK = BITFLAG_ENCRYPTED | BITFLAG_DATA_DESCRIPTOR | BITFLAG_STRONG_ENCRYPTION | BITFLAG_LANG_ENCODING_FLAG;
      VENDOR_VERSION_AE_1 = 1;
      ZIP64_PROPERTIES = [
        [PROPERTY_NAME_UNCOMPRESSED_SIZE, MAX_32_BITS],
        [PROPERTY_NAME_COMPRESSED_SIZE, MAX_32_BITS],
        [PROPERTY_NAME_OFFSET, MAX_32_BITS],
        [PROPERTY_NAME_DISK_NUMBER_START, MAX_16_BITS]
      ];
      ZIP64_EXTRACTION = {
        [MAX_16_BITS]: {
          getValue: getUint32,
          bytes: 4
        },
        [MAX_32_BITS]: {
          getValue: getBigUint64,
          bytes: 8
        }
      };
      MAX_SAFE_UINT64 = BigInt(Number.MAX_SAFE_INTEGER);
      UNSET_NTFS_TIMES = [BigInt(0), BigInt("0x8000000000000000")];
      MAX_END_OF_CENTRAL_DIR_PROBES = 64;
      MAX_DEFLATE_EXPANSION_RATIO = 1032;
      CENTRAL_DIRECTORY_UNREACHABLE = 0;
      CENTRAL_DIRECTORY_PLAUSIBLE = 1;
      CENTRAL_DIRECTORY_REACHABLE = 2;
      ZipReader = class {
        constructor(reader, options = {}) {
          Object.assign(this, {
            reader: new GenericReader(reader),
            options: options || {},
            readRanges: createReadRanges(),
            defaultReadRanges: createReadRanges(),
            entriesMissingZip64ExtraField: /* @__PURE__ */ new WeakSet()
          });
        }
        async *getEntriesGenerator(options = {}) {
          const zipReader = this;
          const signal = checkSignalOption(getOptionValue(zipReader, options, OPTION_SIGNAL));
          throwIfAborted(signal);
          let { reader } = zipReader;
          await initStream(reader);
          throwIfAborted(signal);
          if (reader.size === UNDEFINED_VALUE || !reader.readUint8Array) {
            const readable = signal ? toCompatibleReadable(reader.readable).pipeThrough(new TransformStream(), { signal }) : reader.readable;
            reader = new BlobReader(await streamToBlob(readable));
            await initStream(reader);
            throwIfAborted(signal);
          }
          if (reader.size < END_OF_CENTRAL_DIR_LENGTH) {
            throw new Error(ERR_BAD_FORMAT);
          }
          const warnings = zipReader.warnings = [];
          const strictness = getStrictness(options, zipReader.options);
          const checkAmbiguity = strictness == STRICTNESS_STRICT;
          const rejectAmbiguousEndOfDirectory = strictness != STRICTNESS_TOLERANT;
          const maxAppendedDataSize = getMaxAppendedDataSize(getOptionValue(zipReader, options, OPTION_MAX_APPENDED_DATA_SIZE), strictness);
          const filenameValidation = getFilenameValidation(getOptionValue(zipReader, options, OPTION_FILENAME_VALIDATION), strictness);
          const normalizeFilename = getOptionValue(zipReader, options, OPTION_NORMALIZE_FILENAME);
          const { endOfDirectoryInfo, endOfDirectoryReachingEndCount } = await findEndOfCentralDirectory(reader, rejectAmbiguousEndOfDirectory, maxAppendedDataSize);
          throwIfAborted(signal);
          if (!endOfDirectoryInfo) {
            if (await startsWithSplitZipSignature(reader)) {
              throw new Error(ERR_SPLIT_ZIP_FILE);
            } else {
              throw new Error(ERR_EOCDR_NOT_FOUND);
            }
          }
          if (rejectAmbiguousEndOfDirectory && endOfDirectoryReachingEndCount > 1) {
            throwAmbiguousArchive(WARNING_MULTIPLE_END_OF_CENTRAL_DIRECTORY);
          }
          const endOfDirectoryView = getDataView(endOfDirectoryInfo);
          let directoryDataLength = getUint32(endOfDirectoryView, 12);
          let directoryDataOffset = getUint32(endOfDirectoryView, 16);
          const commentOffset = endOfDirectoryInfo.offset;
          const commentLength = getUint16(endOfDirectoryView, 20);
          const appendedDataOffset = commentOffset + END_OF_CENTRAL_DIR_LENGTH + commentLength;
          const appendedDataLength = reader.size - appendedDataOffset;
          if (appendedDataLength > maxAppendedDataSize) {
            throwAmbiguousArchive(WARNING_APPENDED_DATA);
          }
          if (appendedDataLength > 0) {
            addWarning(warnings, WARNING_APPENDED_DATA);
          }
          let lastDiskNumber = getUint16(endOfDirectoryView, 4);
          const expectedLastDiskNumber = reader.lastDiskNumber || 0;
          let diskNumber = getUint16(endOfDirectoryView, 6);
          let filesLength = getUint16(endOfDirectoryView, 10);
          let prependedDataLength = 0;
          let prependedCentralDirectory;
          let startOffset;
          let zip64EndOfDirectory;
          let zip64EndOfDirectoryVersion2;
          let zip64EndOfDirectoryLength = ZIP64_END_OF_CENTRAL_DIR_LENGTH;
          let directoryEncryptionInfo;
          const requiresZip64 = directoryDataOffset == MAX_32_BITS || directoryDataLength == MAX_32_BITS || filesLength == MAX_16_BITS || diskNumber == MAX_16_BITS;
          if (directoryDataOffset != MAX_32_BITS && diskNumber != MAX_16_BITS) {
            directoryDataOffset += getDiskOffset(reader, diskNumber);
          }
          if (requiresZip64) {
            const endOfDirectoryLocatorArray = endOfDirectoryInfo.offset >= ZIP64_END_OF_CENTRAL_DIR_LOCATOR_LENGTH ? await readUint8Array(reader, endOfDirectoryInfo.offset - ZIP64_END_OF_CENTRAL_DIR_LOCATOR_LENGTH, ZIP64_END_OF_CENTRAL_DIR_LOCATOR_LENGTH) : EMPTY_UINT8_ARRAY;
            const endOfDirectoryLocatorView = getDataView(endOfDirectoryLocatorArray);
            if (endOfDirectoryLocatorArray.length == ZIP64_END_OF_CENTRAL_DIR_LOCATOR_LENGTH && getUint32(endOfDirectoryLocatorView, 0) == ZIP64_END_OF_CENTRAL_DIR_LOCATOR_SIGNATURE) {
              directoryDataOffset = getDiskOffset(reader, getUint32(endOfDirectoryLocatorView, 4)) + getBigUint64(endOfDirectoryLocatorView, 8);
              let endOfDirectoryArray = await readUint8Array(reader, directoryDataOffset, ZIP64_END_OF_CENTRAL_DIR_LENGTH);
              let endOfDirectoryView2 = getDataView(endOfDirectoryArray);
              if (endOfDirectoryArray.length < ZIP64_END_OF_CENTRAL_DIR_LENGTH || getUint32(endOfDirectoryView2, 0) != ZIP64_END_OF_CENTRAL_DIR_SIGNATURE) {
                const locatorOffset = endOfDirectoryInfo.offset - ZIP64_END_OF_CENTRAL_DIR_LOCATOR_LENGTH;
                let expectedDirectoryDataOffset = await findZip64EndOfDirectoryOffset(reader, locatorOffset);
                if (expectedDirectoryDataOffset === UNDEFINED_VALUE) {
                  expectedDirectoryDataOffset = locatorOffset - ZIP64_END_OF_CENTRAL_DIR_LENGTH;
                }
                if (await startsWithSignature(reader, expectedDirectoryDataOffset, ZIP64_END_OF_CENTRAL_DIR_SIGNATURE) && directoryDataOffset != expectedDirectoryDataOffset) {
                  const originalDirectoryDataOffset = directoryDataOffset;
                  directoryDataOffset = expectedDirectoryDataOffset;
                  if (directoryDataOffset > originalDirectoryDataOffset) {
                    prependedDataLength = directoryDataOffset - originalDirectoryDataOffset;
                  }
                  endOfDirectoryArray = await readUint8Array(reader, directoryDataOffset, ZIP64_END_OF_CENTRAL_DIR_LENGTH);
                  endOfDirectoryView2 = getDataView(endOfDirectoryArray);
                }
              }
              if (endOfDirectoryArray.length < ZIP64_END_OF_CENTRAL_DIR_LENGTH || getUint32(endOfDirectoryView2, 0) != ZIP64_END_OF_CENTRAL_DIR_SIGNATURE) {
                throw new Error(ERR_EOCDR_LOCATOR_ZIP64_NOT_FOUND);
              }
              zip64EndOfDirectory = true;
              zip64EndOfDirectoryVersion2 = getBigUint64(endOfDirectoryView2, 4) > ZIP64_END_OF_CENTRAL_DIR_LENGTH - 12;
              if (zip64EndOfDirectoryVersion2) {
                const extensibleDataLength = Math.min(
                  getBigUint64(endOfDirectoryView2, 4) - (ZIP64_END_OF_CENTRAL_DIR_LENGTH - 12),
                  reader.size - directoryDataOffset - ZIP64_END_OF_CENTRAL_DIR_LENGTH
                );
                if (extensibleDataLength > 0) {
                  zip64EndOfDirectoryLength += extensibleDataLength;
                  const rawExtensibleData = await readUint8Array(reader, directoryDataOffset + ZIP64_END_OF_CENTRAL_DIR_LENGTH, extensibleDataLength);
                  directoryEncryptionInfo = getDirectoryEncryptionInfo(rawExtensibleData);
                }
              }
              if (lastDiskNumber == MAX_16_BITS) {
                lastDiskNumber = getUint32(endOfDirectoryView2, 16);
              } else if (lastDiskNumber != getUint32(endOfDirectoryView2, 16)) {
                reportAmbiguity(checkAmbiguity, warnings, WARNING_MISMATCHED_ZIP64_END_OF_CENTRAL_DIRECTORY);
              }
              if (diskNumber == MAX_16_BITS) {
                diskNumber = getUint32(endOfDirectoryView2, 20);
              } else if (diskNumber != getUint32(endOfDirectoryView2, 20)) {
                reportAmbiguity(checkAmbiguity, warnings, WARNING_MISMATCHED_ZIP64_END_OF_CENTRAL_DIRECTORY);
              }
              if (filesLength == MAX_16_BITS) {
                filesLength = getBigUint64(endOfDirectoryView2, 32);
              } else if (filesLength != getBigUint64(endOfDirectoryView2, 32)) {
                reportAmbiguity(checkAmbiguity, warnings, WARNING_MISMATCHED_ZIP64_END_OF_CENTRAL_DIRECTORY);
              }
              if (directoryDataLength == MAX_32_BITS) {
                directoryDataLength = getBigUint64(endOfDirectoryView2, 40);
              } else if (directoryDataLength != getBigUint64(endOfDirectoryView2, 40)) {
                reportAmbiguity(checkAmbiguity, warnings, WARNING_MISMATCHED_ZIP64_END_OF_CENTRAL_DIRECTORY);
              }
              directoryDataOffset = getDiskOffset(reader, diskNumber) + getBigUint64(endOfDirectoryView2, 48) + prependedDataLength;
            } else if (directoryDataOffset == MAX_32_BITS || directoryDataLength == MAX_32_BITS || diskNumber == MAX_16_BITS) {
              throw new Error(ERR_EOCDR_LOCATOR_ZIP64_NOT_FOUND);
            }
          }
          let declaredDirectoryDataLength = directoryDataLength;
          const centralDirectoryEndOffset = endOfDirectoryInfo.offset - (zip64EndOfDirectory ? zip64EndOfDirectoryLength + ZIP64_END_OF_CENTRAL_DIR_LOCATOR_LENGTH : 0);
          if (lastDiskNumber && lastDiskNumber != expectedLastDiskNumber) {
            throw new Error(ERR_SPLIT_ZIP_FILE);
          }
          if (directoryDataOffset < 0) {
            throw new Error(ERR_BAD_FORMAT);
          }
          let offset = 0;
          let directoryArray = directoryDataOffset < reader.size ? await readUint8Array(reader, directoryDataOffset, directoryDataLength) : EMPTY_UINT8_ARRAY;
          throwIfAborted(signal);
          let directoryView = getDataView(directoryArray);
          if (directoryDataLength) {
            let expectedDirectoryDataOffset = centralDirectoryEndOffset - directoryDataLength;
            if (directoryDataOffset != expectedDirectoryDataOffset && diskNumber == lastDiskNumber) {
              const storedPointsAtDirectory = directoryArray.length >= 4 && (getUint32(directoryView, offset) == CENTRAL_FILE_HEADER_SIGNATURE || Boolean(directoryEncryptionInfo && directoryEncryptionInfo.compressedSize) || detectEncryptedCentralDirectory(directoryView));
              if (!storedPointsAtDirectory && expectedDirectoryDataOffset < 0) {
                throw new Error(ERR_BAD_FORMAT);
              }
              let reconcile = !storedPointsAtDirectory;
              if (expectedDirectoryDataOffset >= 0 && expectedDirectoryDataOffset + 4 <= reader.size) {
                let expectedPointsAtDirectory = await pointsAtDirectory(reader, expectedDirectoryDataOffset);
                if (!expectedPointsAtDirectory) {
                  const signatureRecordOffset = await findDigitalSignatureRecordOffset(reader, centralDirectoryEndOffset);
                  const signedDirectoryDataOffset = signatureRecordOffset - directoryDataLength;
                  if (signatureRecordOffset !== UNDEFINED_VALUE && signedDirectoryDataOffset >= 0 && await pointsAtDirectory(reader, signedDirectoryDataOffset)) {
                    expectedDirectoryDataOffset = signedDirectoryDataOffset;
                    expectedPointsAtDirectory = true;
                  }
                }
                if (storedPointsAtDirectory) {
                  reconcile = expectedPointsAtDirectory;
                }
              }
              if (reconcile && expectedDirectoryDataOffset != directoryDataOffset) {
                const originalDirectoryDataOffset = directoryDataOffset;
                directoryDataOffset = expectedDirectoryDataOffset;
                directoryArray = await readUint8Array(reader, directoryDataOffset, directoryDataLength);
                directoryView = getDataView(directoryArray);
                const offsetDelta = directoryDataOffset - originalDirectoryDataOffset;
                const { localHeaderFound, shiftedLocalHeaderFound } = await probeLocalHeaders(reader, directoryArray, directoryView, offsetDelta);
                if (offsetDelta > 0 && !(localHeaderFound && !shiftedLocalHeaderFound)) {
                  prependedDataLength += offsetDelta;
                  prependedCentralDirectory = storedPointsAtDirectory;
                } else {
                  reportAmbiguity(checkAmbiguity, warnings, WARNING_MISMATCHED_CENTRAL_DIRECTORY_OFFSET);
                  if (offsetDelta < 0 && !localHeaderFound && shiftedLocalHeaderFound) {
                    prependedDataLength += offsetDelta;
                  }
                }
              }
            }
            if (directoryArray.length < 4) {
              throw new Error(ERR_BAD_FORMAT);
            }
          } else if (!filesLength && directoryDataOffset < centralDirectoryEndOffset && diskNumber == lastDiskNumber) {
            prependedDataLength += centralDirectoryEndOffset - directoryDataOffset;
            directoryDataOffset = centralDirectoryEndOffset;
          }
          const expectedDirectoryDataLength = centralDirectoryEndOffset - directoryDataOffset;
          if (directoryDataLength != expectedDirectoryDataLength && expectedDirectoryDataLength >= 0 && diskNumber == lastDiskNumber) {
            directoryDataLength = expectedDirectoryDataLength;
            directoryArray = await readUint8Array(reader, directoryDataOffset, directoryDataLength);
            directoryView = getDataView(directoryArray);
          }
          if (directoryDataOffset < 0 || directoryDataOffset >= reader.size) {
            throw new Error(ERR_BAD_FORMAT);
          }
          zipReader.directoryOffset = directoryDataOffset;
          zipReader.directoryLength = declaredDirectoryDataLength;
          const decryptCentralDirectory = getFunctionOptionValue(zipReader, options, OPTION_DECRYPT_CENTRAL_DIRECTORY);
          let decryptedDirectory, dataAfterEncryptedDirectory;
          if (decryptCentralDirectory && filesLength && directoryArray.length >= 4 && getUint32(directoryView, 0) != CENTRAL_FILE_HEADER_SIGNATURE && (zip64EndOfDirectoryVersion2 || detectEncryptedCentralDirectory(directoryView))) {
            const encryptedDirectoryDataLength = getEncryptedDirectoryDataLength(directoryEncryptionInfo, declaredDirectoryDataLength, directoryArray.length);
            dataAfterEncryptedDirectory = directoryArray.subarray(encryptedDirectoryDataLength);
            directoryArray = await decryptCentralDirectory(directoryArray.subarray(0, encryptedDirectoryDataLength), directoryEncryptionInfo);
            directoryView = getDataView(directoryArray);
            declaredDirectoryDataLength = directoryArray.length;
            decryptedDirectory = true;
          }
          if (directoryEncryptionInfo && !decryptedDirectory && (directoryArray.length < 4 || getUint32(directoryView, 0) == CENTRAL_FILE_HEADER_SIGNATURE)) {
            addWarning(warnings, WARNING_UNKNOWN_ZIP64_EXTENSIBLE_DATA);
          }
          startOffset = directoryDataOffset;
          const filenameEncoding = getOptionValue(zipReader, options, OPTION_FILENAME_ENCODING);
          const commentEncoding = getOptionValue(zipReader, options, OPTION_COMMENT_ENCODING);
          const filenames = /* @__PURE__ */ new Set();
          let duplicateFilename;
          let previousEntryPosition = -Infinity;
          const recoverWrappedFilesLength = !checkAmbiguity && !zip64EndOfDirectory;
          if (!filesLength && recoverWrappedFilesLength) {
            filesLength = getWrappedFilesLength(directoryView, directoryArray, offset);
            if (filesLength) {
              addWarning(warnings, WARNING_WRAPPED_ENTRIES_COUNT);
            }
          }
          const entryOptions = Object.assign({}, zipReader.options, options, { [OPTION_STRICTNESS]: strictness });
          delete entryOptions[OPTION_CHECK_AMBIGUITY];
          delete entryOptions.onprogress;
          entryOptions[OPTION_SIGNAL] = zipReader.options[OPTION_SIGNAL];
          throwIfAborted(signal);
          for (let indexFile = 0; indexFile < filesLength; indexFile++) {
            const fileEntry = new ZipEntry(reader, entryOptions);
            if (offset + CENTRAL_FILE_HEADER_LENGTH > directoryArray.length || getUint32(directoryView, offset) != CENTRAL_FILE_HEADER_SIGNATURE) {
              if (indexFile == 0 && !decryptedDirectory && (zip64EndOfDirectoryVersion2 || detectEncryptedCentralDirectory(directoryView))) {
                throw new Error(ERR_ENCRYPTED_CENTRAL_DIRECTORY);
              }
              throw new Error(ERR_CENTRAL_DIRECTORY_NOT_FOUND);
            }
            readCommonHeader(fileEntry, directoryView, offset + 6);
            const languageEncodingFlag = Boolean(fileEntry.bitFlag.languageEncodingFlag);
            const filenameOffset = offset + CENTRAL_FILE_HEADER_LENGTH;
            const extraFieldOffset = filenameOffset + fileEntry.filenameLength;
            const commentOffset2 = extraFieldOffset + fileEntry.extraFieldLength;
            const versionMadeBy = getUint16(directoryView, offset + 4);
            const msDosCompatible = versionMadeBy >> 8 == 0;
            const commentLength2 = getUint16(directoryView, offset + 32);
            const endOffset = commentOffset2 + commentLength2;
            const rawEntryData = new Uint8Array(directoryArray.subarray(filenameOffset, endOffset));
            const rawFilename = rawEntryData.subarray(0, fileEntry.filenameLength);
            const rawComment = rawEntryData.subarray(fileEntry.filenameLength + fileEntry.extraFieldLength);
            const filenameUTF8 = languageEncodingFlag || !filenameEncoding && isUTF8Text(rawFilename);
            const commentUTF8 = languageEncodingFlag || !commentEncoding && isUTF8Text(rawComment);
            const externalFileAttributes = getUint32(directoryView, offset + 38);
            const msdosAttributesRaw = externalFileAttributes & MAX_8_BITS;
            const msdosAttributes = {
              readOnly: Boolean(msdosAttributesRaw & FILE_ATTR_MSDOS_READONLY_MASK),
              hidden: Boolean(msdosAttributesRaw & FILE_ATTR_MSDOS_HIDDEN_MASK),
              system: Boolean(msdosAttributesRaw & FILE_ATTR_MSDOS_SYSTEM_MASK),
              directory: Boolean(msdosAttributesRaw & FILE_ATTR_MSDOS_DIR_MASK),
              archive: Boolean(msdosAttributesRaw & FILE_ATTR_MSDOS_ARCHIVE_MASK)
            };
            const offsetFileEntry = getUint32(directoryView, offset + 42);
            const decode2 = getFunctionOptionValue(zipReader, options, OPTION_DECODE_TEXT) || decodeText;
            const rawFilenameEncoding = filenameUTF8 ? CHARSET_UTF8 : filenameEncoding || CHARSET_CP437;
            const rawCommentEncoding = commentUTF8 ? CHARSET_UTF8 : commentEncoding || CHARSET_CP437;
            let filename = decode2(rawFilename, rawFilenameEncoding, TEXT_TYPE_FILENAME);
            if (filename === UNDEFINED_VALUE) {
              filename = decodeText(rawFilename, rawFilenameEncoding);
            }
            let comment = decode2(rawComment, rawCommentEncoding, TEXT_TYPE_COMMENT);
            if (comment === UNDEFINED_VALUE) {
              comment = decodeText(rawComment, rawCommentEncoding);
            }
            Object.assign(fileEntry, {
              index: indexFile,
              decryptedDirectory,
              versionMadeBy,
              msDosCompatible,
              zip64: false,
              compressedSize: 0,
              uncompressedSize: 0,
              commentLength: commentLength2,
              offset: offsetFileEntry,
              diskNumberStart: getUint16(directoryView, offset + 34),
              internalFileAttributes: getUint16(directoryView, offset + 36),
              externalFileAttributes,
              msdosAttributesRaw,
              msdosAttributes,
              rawFilename,
              filenameUTF8,
              commentUTF8,
              rawExtraField: rawEntryData.subarray(fileEntry.filenameLength, fileEntry.filenameLength + fileEntry.extraFieldLength),
              rawComment,
              filename,
              comment
            });
            let malformedExtraField;
            try {
              malformedExtraField = readCommonFooter(fileEntry, fileEntry, directoryView, offset + 6);
            } catch (error) {
              if (checkAmbiguity || error.message != ERR_EXTRAFIELD_ZIP64_NOT_FOUND) {
                throw error;
              }
              fileEntry.zip64ExtraFieldMissing = true;
              addWarning(warnings, WARNING_MISSING_ZIP64_EXTRA_FIELD, fileEntry.filename);
            }
            filename = fileEntry.filename;
            if (normalizeFilename) {
              const normalizedFilename = normalizeFilename(filename);
              if (normalizedFilename !== UNDEFINED_VALUE) {
                filename = fileEntry.filename = normalizedFilename;
              }
            }
            if (isUnsafeFilename(filename, filenameValidation)) {
              const error = new Error(ERR_UNSAFE_FILENAME);
              error.filename = filename;
              throw error;
            }
            if (malformedExtraField) {
              addWarning(warnings, WARNING_MALFORMED_EXTRA_FIELD, filename);
            }
            if (fileEntry.zip64ExtraFieldMissing && fileEntry.offset == MAX_32_BITS) {
              startOffset = 0;
            } else {
              fileEntry.offset += prependedDataLength;
              const entryPosition = getDiskOffset(reader, fileEntry.diskNumberStart) + fileEntry.offset;
              startOffset = Math.min(entryPosition, startOffset);
              if (entryPosition < previousEntryPosition) {
                addWarning(warnings, WARNING_UNSORTED_CENTRAL_DIRECTORY, filename);
              }
              previousEntryPosition = entryPosition;
            }
            if ((fileEntry.version & MAX_8_BITS) > MAX_KNOWN_VERSION) {
              addWarning(warnings, WARNING_UNKNOWN_VERSION, filename);
            }
            if ((fileEntry.rawBitFlag & BITFLAG_COMPRESSED_PATCHED_DATA) == BITFLAG_COMPRESSED_PATCHED_DATA) {
              addWarning(warnings, WARNING_COMPRESSED_PATCHED_DATA, filename);
            }
            if (filenames.has(fileEntry.filename)) {
              duplicateFilename = true;
            }
            filenames.add(fileEntry.filename);
            const unixExternalUpper = fileEntry.externalFileAttributes >> 16 & MAX_16_BITS;
            const setuid = Boolean(unixExternalUpper & FILE_ATTR_UNIX_SETUID_MASK);
            const setgid = Boolean(unixExternalUpper & FILE_ATTR_UNIX_SETGID_MASK);
            const sticky = Boolean(unixExternalUpper & FILE_ATTR_UNIX_STICKY_MASK);
            const unixFileType = unixExternalUpper & FILE_ATTR_UNIX_TYPE_MASK;
            const symlink = unixFileType == FILE_ATTR_UNIX_TYPE_SYMLINK;
            const directory = unixFileType == FILE_ATTR_UNIX_TYPE_DIR || msDosCompatible && msdosAttributes.directory || fileEntry.filename.endsWith(DIRECTORY_SIGNATURE);
            const executable = !symlink && !directory && Boolean(unixExternalUpper & FILE_ATTR_UNIX_EXECUTABLE_MASK);
            Object.assign(fileEntry, {
              unixMode: unixExternalUpper || UNDEFINED_VALUE,
              setuid,
              setgid,
              sticky,
              symlink,
              unixExternalUpper,
              executable,
              directory,
              zipCrypto: fileEntry.encrypted && !fileEntry.extraFieldAES && !fileEntry.bitFlag.strongEncryption
            });
            const entry = new Entry(fileEntry);
            if (fileEntry.zip64ExtraFieldMissing) {
              zipReader.entriesMissingZip64ExtraField.add(entry);
            }
            if (options[GET_LOCAL_METADATA] && !directory) {
              entry[GET_LOCAL_METADATA] = async (options2) => {
                const metadata = Object.create(entry);
                await readLocalHeader(fileEntry, metadata, options2);
                return metadata;
              };
            }
            entry.getData = (writer, options2) => fileEntry.getData(writer, entry, zipReader, options2);
            entry.arrayBuffer = async (options2) => {
              const writer = new TransformStream();
              const arrayBufferPromise = streamToBlob(writer.readable).then((blob) => blob.arrayBuffer());
              arrayBufferPromise.catch(() => {
              });
              await fileEntry.getData(
                writer,
                entry,
                zipReader,
                Object.assign({}, options2, { preventClose: false })
              );
              return arrayBufferPromise;
            };
            offset = endOffset;
            if (indexFile == filesLength - 1 && recoverWrappedFilesLength) {
              const wrappedFilesLength = getWrappedFilesLength(directoryView, directoryArray, offset);
              if (wrappedFilesLength) {
                filesLength += wrappedFilesLength;
                addWarning(warnings, WARNING_WRAPPED_ENTRIES_COUNT);
              }
            }
            const { onprogress } = options;
            if (onprogress) {
              try {
                await onprogress(indexFile + 1, filesLength, new Entry(fileEntry));
              } catch {
              }
            }
            throwIfAborted(signal);
            yield entry;
            throwIfAborted(signal);
          }
          let offsetAfterSignature = offset;
          let digitalSignature = readDigitalSignature(directoryArray.subarray(offset)) || (decryptedDirectory ? readDigitalSignature(dataAfterEncryptedDirectory) : UNDEFINED_VALUE);
          if (!digitalSignature && !decryptedDirectory) {
            const signatureRecordOffset = directoryDataOffset + offset;
            const signatureRecordLength = Math.min(centralDirectoryEndOffset - signatureRecordOffset, 6 + MAX_16_BITS);
            if (signatureRecordLength >= 6) {
              digitalSignature = readDigitalSignature(await readUint8Array(reader, signatureRecordOffset, signatureRecordLength));
            }
          }
          if (digitalSignature) {
            zipReader.digitalSignature = digitalSignature;
            offsetAfterSignature = offset + 6 + digitalSignature.length;
          }
          if (offset != declaredDirectoryDataLength && offsetAfterSignature != declaredDirectoryDataLength || !decryptedDirectory && offset != directoryDataLength && offsetAfterSignature != directoryDataLength) {
            reportAmbiguity(checkAmbiguity, warnings, WARNING_TRAILING_CENTRAL_DIRECTORY_DATA);
          }
          if (duplicateFilename) {
            reportAmbiguity(checkAmbiguity, warnings, WARNING_DUPLICATE_FILENAME);
          }
          const extractPrependedData = getOptionValue(zipReader, options, OPTION_EXTRACT_PREPENDED_DATA);
          const extractAppendedData = getOptionValue(zipReader, options, OPTION_EXTRACT_APPENDED_DATA);
          const splitZipSignatureLength = (checkAmbiguity || extractPrependedData) && filesLength && startOffset == SPLIT_ZIP_FILE_SIGNATURE_LENGTH && await startsWithSplitZipMarker(reader) ? SPLIT_ZIP_FILE_SIGNATURE_LENGTH : 0;
          if (checkAmbiguity && (prependedDataLength > 0 || filesLength && startOffset > splitZipSignatureLength)) {
            throwAmbiguousArchive(WARNING_PREPENDED_DATA);
          }
          if (prependedDataLength > 0 || filesLength && startOffset > SPLIT_ZIP_FILE_SIGNATURE_LENGTH) {
            addWarning(warnings, WARNING_PREPENDED_DATA);
          }
          if (prependedCentralDirectory) {
            addWarning(warnings, WARNING_PREPENDED_CENTRAL_DIRECTORY);
          }
          if (extractPrependedData) {
            zipReader.prependedData = startOffset > splitZipSignatureLength ? await readUint8Array(reader, splitZipSignatureLength, startOffset - splitZipSignatureLength) : EMPTY_UINT8_ARRAY;
          }
          zipReader.comment = commentLength ? await readUint8Array(reader, commentOffset + END_OF_CENTRAL_DIR_LENGTH, commentLength) : EMPTY_UINT8_ARRAY;
          if (extractAppendedData) {
            zipReader.appendedData = appendedDataOffset < reader.size ? await readUint8Array(reader, appendedDataOffset, reader.size - appendedDataOffset) : EMPTY_UINT8_ARRAY;
          }
          throwIfAborted(signal);
          return true;
        }
        async getEntries(options = {}) {
          const entries = [];
          for await (const entry of this.getEntriesGenerator(options)) {
            entries.push(entry);
          }
          return entries;
        }
        async close() {
          const { reader } = this;
          if (!reader.readUint8Array && reader.readable && !reader.readable.locked) {
            await reader.readable.cancel();
          }
        }
        [SYMBOL_ASYNC_DISPOSE]() {
          return this.close();
        }
      };
      ZipReaderStream = class {
        constructor(options = {}) {
          let sourceController;
          const { readable, writable } = new TransformStream({
            start(controller) {
              sourceController = controller;
            }
          });
          const zipReader = new ZipReader(readable, options);
          const gen = zipReader.getEntriesGenerator();
          const pendingEntries = /* @__PURE__ */ new Set();
          this.readable = new ReadableStream({
            async pull(controller) {
              const { done, value } = await gen.next();
              if (done)
                return controller.close();
              const entryStream = createEntryStream(value, pendingEntries);
              const chunk = {
                ...value,
                readable: entryStream.readable
              };
              delete chunk.getData;
              Object.defineProperties(chunk, {
                localDirectory: {
                  get: () => value.localDirectory,
                  enumerable: true
                },
                warnings: {
                  get: () => value.warnings,
                  enumerable: true
                }
              });
              controller.enqueue(chunk);
            },
            async cancel(reason) {
              const entryStreams = Array.from(pendingEntries);
              pendingEntries.clear();
              sourceController.error(reason);
              await Promise.allSettled(entryStreams.map((entryStream) => entryStream.cancel(reason)));
              await Promise.allSettled([gen.return(), zipReader.close()]);
            }
          });
          this.writable = writable;
        }
      };
      ZipEntry = class {
        constructor(reader, options) {
          Object.assign(this, {
            reader,
            options
          });
        }
        async getData(writer, fileEntry, zipReader, options = {}) {
          const zipEntry = this;
          const { readRanges, defaultReadRanges, directoryOffset } = zipReader;
          const config2 = getConfiguration();
          const {
            reader,
            index,
            extraFieldAES,
            extraFieldZip64,
            compressionMethod,
            bitFlag,
            rawBitFlag,
            crc32,
            rawLastModDate,
            uncompressedSize,
            compressedSize
          } = zipEntry;
          const {
            dataDescriptor
          } = bitFlag;
          let password = getOptionValue(zipEntry, options, OPTION_PASSWORD);
          let rawPassword = getOptionValue(zipEntry, options, OPTION_RAW_PASSWORD);
          const passThrough = checkPassThroughOption(getOptionValue(zipEntry, options, OPTION_PASS_THROUGH));
          const passThroughCompression = Boolean(passThrough);
          const passThroughEncryption = passThrough === true;
          checkPasswordOption(password, rawPassword);
          password = password && password.length ? password : UNDEFINED_VALUE;
          rawPassword = rawPassword && rawPassword.length ? rawPassword : UNDEFINED_VALUE;
          if (extraFieldAES) {
            if (extraFieldAES.originalCompressionMethod != COMPRESSION_METHOD_AES) {
              throw new Error(ERR_UNSUPPORTED_COMPRESSION);
            }
          }
          const { offset: localHeaderOffset, checkLocalDirectory, localDirectory, warnings } = await readLocalHeader(zipEntry, fileEntry, options);
          const { dataOffset } = localDirectory;
          const checkPasswordOnly = getOptionValue(zipEntry, options, OPTION_CHECK_PASSWORD_ONLY);
          const encrypted = zipEntry.encrypted && (!passThroughEncryption || checkPasswordOnly);
          const zipCrypto = encrypted && zipEntry.zipCrypto;
          if (encrypted && (zipEntry.rawBitFlag & BITFLAG_STRONG_ENCRYPTION) == BITFLAG_STRONG_ENCRYPTION) {
            throw new Error(ERR_UNSUPPORTED_ENCRYPTION);
          }
          const registeredCodec = passThroughCompression ? UNDEFINED_VALUE : getRegisteredCodec(compressionMethod);
          if (compressionMethod != COMPRESSION_METHOD_STORE && compressionMethod != COMPRESSION_METHOD_DEFLATE && compressionMethod != COMPRESSION_METHOD_DEFLATE_64 && !registeredCodec && !passThroughCompression) {
            throw new Error(ERR_UNSUPPORTED_COMPRESSION);
          }
          if (encrypted) {
            if (!zipCrypto && (extraFieldAES.strength < 1 || extraFieldAES.strength > 3)) {
              throw new Error(ERR_UNSUPPORTED_ENCRYPTION);
            } else if (!password && !rawPassword) {
              throw new Error(ERR_ENCRYPTED);
            }
          }
          if (dataOffset + compressedSize > Math.min(reader.size, directoryOffset)) {
            throw new Error(ERR_ENTRY_DATA_OUT_OF_BOUNDS);
          }
          const size = compressedSize;
          const signal = checkSignalOption(getOptionValue(zipEntry, options, OPTION_SIGNAL));
          throwIfAborted(signal);
          const checkOverlappingEntryOnly = getOptionValue(zipEntry, options, OPTION_CHECK_OVERLAPPING_ENTRY_ONLY);
          const checkOverlappingEntry = checkOverlappingEntryOnly || getOptionValue(zipEntry, options, OPTION_CHECK_OVERLAPPING_ENTRY);
          const rejectOverlappingEntry = checkOverlappingEntry === UNDEFINED_VALUE ? getStrictness(options, zipEntry.options) != STRICTNESS_TOLERANT : checkOverlappingEntry;
          const { onstart, onprogress, onend } = options;
          const compressed = compressionMethod != COMPRESSION_METHOD_STORE && !passThroughCompression;
          const outputSize = passThroughCompression ? compressedSize - getEncryptionOverhead(encrypted, zipCrypto, extraFieldAES && extraFieldAES.strength) : uncompressedSize;
          const deflate64 = compressionMethod == COMPRESSION_METHOD_DEFLATE_64;
          let useCompressionStream = getOptionValue(zipEntry, options, OPTION_USE_COMPRESSION_STREAM);
          if (deflate64) {
            useCompressionStream = false;
          }
          const checkCrc32Option = getOptionValue(zipEntry, options, OPTION_CHECK_CRC32);
          const checkCrc32 = (checkCrc32Option === UNDEFINED_VALUE ? getOptionValue(zipEntry, options, OPTION_CHECK_SIGNATURE) : checkCrc32Option) && !passThroughCompression && (!encrypted || zipCrypto || extraFieldAES && extraFieldAES.vendorVersion == VENDOR_VERSION_AE_1);
          const workerOptions = {
            options: {
              codecType: CODEC_INFLATE,
              password,
              rawPassword,
              zipCrypto,
              encryptionStrength: extraFieldAES && extraFieldAES.strength,
              checkCrc32,
              checkAuthenticationCode: getOptionValue(zipEntry, options, OPTION_CHECK_AUTHENTICATION_CODE),
              passwordVerification: zipCrypto && (dataDescriptor ? rawLastModDate >>> 8 & MAX_8_BITS : crc32 >>> 24 & MAX_8_BITS),
              outputSize,
              crc32,
              compressed,
              encrypted,
              useWebWorkers: getOptionValue(zipEntry, options, OPTION_USE_WEB_WORKERS),
              useCompressionStream,
              deflate64,
              format: registeredCodec ? registeredCodec.format : UNDEFINED_VALUE,
              codecURI: registeredCodec ? registeredCodec.codecURI : UNDEFINED_VALUE,
              compressionMethod,
              rawBitFlag,
              checkPasswordOnly
            },
            config: config2,
            streamOptions: { signal, size, onstart, onprogress, onend }
          };
          if (rejectOverlappingEntry) {
            await detectOverlappingEntry({
              reader,
              fileEntry,
              index,
              offset: localHeaderOffset,
              crc32,
              compressedSize,
              uncompressedSize,
              dataOffset,
              dataDescriptor: checkOverlappingEntry && (dataDescriptor || localDirectory.bitFlag.dataDescriptor),
              extraFieldZip64: extraFieldZip64 || localDirectory.extraFieldZip64,
              readRanges: checkOverlappingEntry ? readRanges : defaultReadRanges
            });
          }
          if (checkOverlappingEntry) {
            validateDataDescriptor(zipEntry, localDirectory, checkLocalDirectory ? UNDEFINED_VALUE : warnings);
          }
          let writable, abortError, aborted;
          try {
            if (!checkOverlappingEntryOnly) {
              if (checkPasswordOnly) {
                writer = new WritableStream();
              }
              writer = new GenericWriter(writer);
              await initStream(writer, getDecodableOutputSize(outputSize, compressedSize, compressed));
              ({ writable } = writer);
              const readable = toCompatibleReadable(reader.createReadable({ offset: dataOffset, size }));
              const { outputSize: writtenSize } = await runWorker2({ readable, writable }, workerOptions);
              throwIfAborted(signal);
              if (writtenSize != outputSize) {
                throw Object.assign(new Error(ERR_INVALID_UNCOMPRESSED_SIZE), { outputSize: writtenSize });
              }
              writer.size += writtenSize;
            }
          } catch (error) {
            if (isErrorObject(error) && error.outputSize !== UNDEFINED_VALUE) {
              writer.size += error.outputSize;
            }
            if (!checkPasswordOnly || !isErrorObject(error) || error.message != ERR_ABORT_CHECK_PASSWORD) {
              abortError = error;
              aborted = true;
              throw error;
            }
          } finally {
            const preventClose = !ownsWritable(writer) && getOptionValue(zipEntry, options, OPTION_PREVENT_CLOSE);
            if (writable && !writable.locked) {
              const writableWriter = writable.getWriter();
              try {
                if (!aborted && writableWriter.desiredSize === null) {
                  await writableWriter.closed;
                } else if (!preventClose && aborted) {
                  await writableWriter.abort(abortError).catch(() => {
                  });
                } else if (!preventClose) {
                  await writableWriter.close();
                }
              } finally {
                writableWriter.releaseLock();
              }
            }
          }
          return checkPasswordOnly || checkOverlappingEntryOnly ? UNDEFINED_VALUE : writer.getData ? writer.getData() : writable;
        }
      };
    }
  });

  // uploader.js
  init_define_AOS_BUNDLED_IMAGES();

  // packages.js
  init_define_AOS_BUNDLED_IMAGES();

  // node_modules/@zip.js/zip.js/index-native.js
  init_define_AOS_BUNDLED_IMAGES();

  // node_modules/@zip.js/zip.js/lib/zip-fs-native.js
  init_define_AOS_BUNDLED_IMAGES();
  init_configuration();

  // node_modules/@zip.js/zip.js/lib/core/web-worker-inline-native.js
  init_define_AOS_BUNDLED_IMAGES();
  var t = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258];
  var e = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
  var n = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577];
  var r = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
  var o = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
  var i = new Uint8Array(288);
  i.fill(8, 0, 144), i.fill(9, 144, 256), i.fill(7, 256, 280), i.fill(8, 280, 288);
  var l = new Uint8Array(30).fill(5);
  function U(t2) {
    const e2 = new Uint16Array(16);
    for (const n3 of t2) e2[n3]++;
    e2[0] = 0;
    const n2 = new Uint16Array(17);
    for (let t3 = 1; t3 <= 15; t3++) n2[t3 + 1] = n2[t3] + e2[t3];
    const r2 = new Uint16Array(t2.length);
    for (let e3 = 0; e3 < t2.length; e3++) t2[e3] && (r2[n2[t2[e3]]++] = e3);
    return { lengthCounts: e2, symbols: r2 };
  }
  var u = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  var Y = (c = () => (function(u2) {
    let Y2 = 0, c2 = 0, f = 0, E = new Uint8Array(1024), W2 = 0, s = 0;
    for (; !s; ) {
      s = p(1);
      const t2 = p(2);
      if (0 == t2) S();
      else if (1 == t2) k(U(i), U(l));
      else {
        if (2 != t2) throw new Error("invalid deflate block type");
        k(...C2());
      }
    }
    return E.subarray(0, W2);
    function g2() {
      if (Y2 >= u2.length) throw new Error("unexpected end of deflate data");
      return u2[Y2++];
    }
    function p(t2) {
      for (; f < t2; ) c2 |= g2() << f, f += 8;
      const e2 = c2 & (1 << t2) - 1;
      return c2 >>>= t2, f -= t2, e2;
    }
    function S() {
      c2 = 0, f = 0;
      const t2 = g2() | g2() << 8;
      Y2 += 2, V2(W2 + t2);
      for (let e2 = 0; e2 < t2; e2++) E[W2++] = g2();
    }
    function k(o2, i2) {
      let l2 = J2(o2);
      for (; 256 != l2; ) {
        if (l2 < 256) V2(W2 + 1), E[W2++] = l2;
        else {
          const o3 = l2 - 257, U2 = t[o3] + p(e[o3]), u3 = J2(i2), Y3 = n[u3] + p(r[u3]);
          V2(W2 + U2);
          const c3 = W2 - Y3;
          for (let t2 = 0; t2 < U2; t2++) E[W2++] = E[c3 + t2];
        }
        l2 = J2(o2);
      }
    }
    function C2() {
      const t2 = p(5) + 257, e2 = p(5) + 1, n2 = p(4) + 4, r2 = new Uint8Array(19);
      for (let t3 = 0; t3 < n2; t3++) r2[o[t3]] = p(3);
      const i2 = U(r2), l2 = new Uint8Array(t2 + e2);
      let u3 = 0;
      for (; u3 < l2.length; ) {
        const t3 = J2(i2);
        if (t3 < 16) l2[u3++] = t3;
        else if (16 == t3) {
          const t4 = l2[u3 - 1];
          let e3 = p(2) + 3;
          for (; e3--; ) l2[u3++] = t4;
        } else u3 += 17 == t3 ? p(3) + 3 : p(7) + 11;
      }
      return [U(l2.subarray(0, t2)), U(l2.subarray(t2))];
    }
    function J2(t2) {
      const { lengthCounts: e2, symbols: n2 } = t2;
      let r2 = 0, o2 = 0, i2 = 0;
      for (let t3 = 1; t3 <= 15; t3++) {
        r2 |= p(1);
        const l2 = e2[t3];
        if (r2 - o2 < l2) return n2[i2 + (r2 - o2)];
        i2 += l2, o2 = o2 + l2 << 1, r2 <<= 1;
      }
      throw new Error("invalid huffman code");
    }
    function V2(t2) {
      if (E.length < t2) {
        let e2 = 2 * E.length;
        for (; e2 < t2; ) e2 *= 2;
        const n2 = new Uint8Array(e2);
        n2.set(E.subarray(0, W2)), E = n2;
      }
    }
  })((function(t2) {
    const e2 = (t2 = String(t2).replace(/[^A-Za-z0-9+/=]/g, "")).length, n2 = [];
    for (let r2 = 0; r2 < e2; r2 += 4) {
      const e3 = u.indexOf(t2[r2]) << 18 | u.indexOf(t2[r2 + 1]) << 12 | (63 & u.indexOf(t2[r2 + 2])) << 6 | 63 & u.indexOf(t2[r2 + 3]);
      n2.push(e3 >> 16 & 255), "=" !== t2[r2 + 2] && n2.push(e3 >> 8 & 255), "=" !== t2[r2 + 3] && n2.push(255 & e3);
    }
    return new Uint8Array(n2);
  })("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")), (t2) => t2({ workerURI: (t3) => {
    const e2 = "text/javascript";
    let n2 = c();
    if ("string" == typeof n2 && (n2 = new TextEncoder().encode(n2)), t3) {
      const t4 = new Blob([n2], { type: e2 });
      return URL.createObjectURL(t4);
    }
    return "data:" + e2 + ";base64," + (function(t4) {
      let e3 = "";
      const n3 = t4.length;
      let r2 = 0;
      for (; r2 + 2 < n3; r2 += 3) {
        const n4 = t4[r2] << 16 | t4[r2 + 1] << 8 | t4[r2 + 2];
        e3 += u[n4 >> 18 & 63] + u[n4 >> 12 & 63] + u[n4 >> 6 & 63] + u[63 & n4];
      }
      const o2 = n3 - r2;
      if (1 === o2) {
        const n4 = t4[r2] << 16;
        e3 += u[n4 >> 18 & 63] + u[n4 >> 12 & 63] + "==";
      } else if (2 === o2) {
        const n4 = t4[r2] << 16 | t4[r2 + 1] << 8;
        e3 += u[n4 >> 18 & 63] + u[n4 >> 12 & 63] + u[n4 >> 6 & 63] + "=";
      }
      return e3;
    })(n2);
  } }));
  var c;

  // node_modules/@zip.js/zip.js/lib/zip-fs-core-native.js
  init_define_AOS_BUNDLED_IMAGES();

  // node_modules/@zip.js/zip.js/lib/zip-core-native.js
  init_define_AOS_BUNDLED_IMAGES();

  // node_modules/@zip.js/zip.js/lib/zip-core-base.js
  init_define_AOS_BUNDLED_IMAGES();
  init_configuration();

  // node_modules/@zip.js/zip.js/lib/zip-core-reader.js
  init_define_AOS_BUNDLED_IMAGES();

  // node_modules/@zip.js/zip.js/lib/core/codec-worker-web.js
  init_define_AOS_BUNDLED_IMAGES();
  init_constants();
  init_array();
  init_error();
  init_codec_stream();
  init_codec_worker();
  var MODULE_WORKER_OPTIONS = { type: "module" };
  var ERROR_EVENT_TYPE = "error";
  var MESSAGE_ERROR_EVENT_TYPE = "messageerror";
  var ABORT_EVENT_TYPE = "abort";
  var webWorkerSource;
  var webWorkerURI;
  var webWorkerOptions;
  setWebWorkerBackend(createWebWorkerInterface);
  function createWebWorkerInterface(workerData, config2) {
    const { baseURI, chunkSize, workerStartupTimeout } = config2;
    let { wasmURI } = config2;
    if (!workerData.interface) {
      if (typeof wasmURI == FUNCTION_TYPE) {
        wasmURI = wasmURI();
      }
      let worker;
      try {
        worker = getWebWorker(workerData.workerURI, baseURI, workerData);
      } catch {
        disableWebWorker(workerData);
        return createWorkerInterface(workerData, config2);
      }
      Object.assign(workerData, {
        worker,
        workerAlive: false,
        terminated: false,
        startupError: null,
        interface: {
          run: async () => {
            try {
              return await runWebWorker(workerData, { chunkSize, wasmURI, baseURI, workerStartupTimeout });
            } catch (error) {
              if (error && error.workerStartupFailed) {
                disableWebWorker(workerData);
                releaseWorkerStreams(workerData);
                return runWorker(workerData, config2);
              }
              if (error && error.codecImportFailed) {
                if (workerData.reader) {
                  releaseWorkerStreams(workerData);
                  return runWorker(workerData, config2);
                }
                workerData.onTaskFinished();
              }
              throw error;
            }
          }
        }
      });
    }
    return workerData.interface;
  }
  async function runWebWorker(workerData, config2) {
    if (!workerData.worker) {
      const { startupError } = workerData;
      workerData.startupError = null;
      const error = startupError || new Error(ERR_WORKER_STARTUP_TIMEOUT);
      error.workerStartupFailed = true;
      throw error;
    }
    let resolveResult, rejectResult;
    const result = new Promise((resolve, reject) => {
      resolveResult = resolve;
      rejectResult = (error) => {
        const { outputSize, workerOptions } = workerData;
        workerOptions.outputSize = outputSize;
        if (isErrorObject(error)) {
          try {
            error.outputSize = outputSize;
          } catch {
          }
        }
        reject(error);
      };
    });
    Object.assign(workerData, {
      reader: null,
      writer: null,
      outputSize: 0,
      destinationFailed: false,
      destinationError: null,
      resolveResult,
      rejectResult,
      result
    });
    const { readable, options } = workerData;
    const { writable, closed, abortPipe } = watchClosedStream(workerData.writable, workerData);
    try {
      sendMessage({
        type: MESSAGE_START,
        options,
        config: config2
      }, workerData);
    } catch (error) {
      abortPipe();
      try {
        await closed;
      } catch {
      }
      workerData.onTaskFinished();
      throw error;
    }
    Object.assign(workerData, {
      reader: readable.getReader(),
      writer: writable.getWriter()
    });
    const { workerStartupTimeout } = config2;
    if (!workerData.workerAlive && Number.isFinite(workerStartupTimeout) && workerStartupTimeout >= 0) {
      workerData.startupTimeout = setTimeout(() => onStartupTimeout(workerData), workerStartupTimeout);
    }
    try {
      const resultValue = await result;
      await closeWritable();
      await closed;
      return resultValue;
    } catch (error) {
      await closeWritable();
      abortPipe();
      try {
        await closed;
      } catch {
      }
      const { outputSize, workerOptions, destinationFailed, destinationError } = workerData;
      workerOptions.outputSize = outputSize;
      const workerFailed = isErrorObject(error) && (error.codecImportFailed || error.workerStartupFailed);
      const reportedError = destinationFailed && !workerFailed ? destinationError : error;
      if (isErrorObject(reportedError)) {
        try {
          reportedError.outputSize = outputSize;
        } catch {
        }
      }
      throw reportedError;
    }
    async function closeWritable() {
      if (!writable.locked) {
        try {
          await writable.getWriter().close();
        } catch {
        }
      }
    }
  }
  function watchClosedStream(writableSource, workerData) {
    const abortController = new AbortController();
    let aborting;
    const { writable, readable } = new TransformStream({
      transform(chunk, controller) {
        workerData.outputSize += chunk.length;
        controller.enqueue(chunk);
      }
    });
    const closed = readable.pipeTo(writableSource, { preventClose: true, preventAbort: true, signal: abortController.signal });
    closed.catch((error) => {
      if (!aborting) {
        Object.assign(workerData, { destinationFailed: true, destinationError: error });
      }
    });
    const { signal } = workerData.workerOptions.streamOptions;
    if (signal) {
      const onAbort = () => abortController.abort(signal.reason);
      const removeAbortListener = () => signal.removeEventListener(ABORT_EVENT_TYPE, onAbort);
      signal.addEventListener(ABORT_EVENT_TYPE, onAbort);
      closed.then(removeAbortListener, removeAbortListener);
    }
    return {
      writable,
      closed,
      abortPipe: () => {
        aborting = true;
        abortController.abort();
      }
    };
  }
  function releaseWorkerStreams(workerData) {
    const { reader } = workerData;
    if (reader) {
      reader.releaseLock();
    }
    workerData.reader = null;
    workerData.writer = null;
  }
  function terminateWorker(workerData) {
    const { worker } = workerData;
    if (worker) {
      try {
        worker.terminate();
      } catch {
      }
    }
    workerData.interface = null;
  }
  function getWebWorker(url, baseURI, workerData, isModuleType, useBlobURI = true) {
    const { createWorker } = workerData;
    let worker, resolvedURI, resolvedOptions;
    if (createWorker) {
      worker = createWorker();
    } else if (webWorkerURI === UNDEFINED_VALUE || webWorkerSource !== url) {
      const isFunctionURI = typeof url == FUNCTION_TYPE;
      if (isFunctionURI) {
        resolvedURI = url(useBlobURI);
      } else {
        resolvedURI = url;
      }
      const isDataURI = resolvedURI.startsWith("data:");
      const isBlobURI = resolvedURI.startsWith("blob:");
      if (isDataURI || isBlobURI) {
        if (isModuleType === UNDEFINED_VALUE) {
          isModuleType = false;
        }
        if (isModuleType) {
          resolvedOptions = MODULE_WORKER_OPTIONS;
        }
        try {
          worker = new Worker(resolvedURI, resolvedOptions);
        } catch (error) {
          if (isBlobURI) {
            try {
              URL.revokeObjectURL(resolvedURI);
            } catch {
            }
          }
          if (isFunctionURI && isBlobURI) {
            return getWebWorker(url, baseURI, workerData, isModuleType, false);
          } else if (!isModuleType) {
            return getWebWorker(url, baseURI, workerData, true, false);
          } else {
            throw error;
          }
        }
      } else {
        if (isModuleType === UNDEFINED_VALUE) {
          isModuleType = true;
        }
        if (isModuleType) {
          resolvedOptions = MODULE_WORKER_OPTIONS;
        }
        try {
          resolvedURI = new URL(resolvedURI, baseURI);
        } catch {
        }
        try {
          worker = new Worker(resolvedURI, resolvedOptions);
        } catch (error) {
          if (isModuleType) {
            return getWebWorker(url, baseURI, workerData, false, useBlobURI);
          } else {
            throw error;
          }
        }
      }
      webWorkerSource = url;
      webWorkerURI = resolvedURI;
      webWorkerOptions = resolvedOptions;
    } else {
      worker = new Worker(webWorkerURI, webWorkerOptions);
    }
    worker.addEventListener(MESSAGE_EVENT_TYPE, (event) => {
      workerData.workerAlive = true;
      clearStartupTimeout(workerData);
      onMessage(event, workerData);
    });
    worker.addEventListener(ERROR_EVENT_TYPE, (event) => onWorkerError(event, workerData));
    worker.addEventListener(MESSAGE_ERROR_EVENT_TYPE, (event) => onWorkerError(event, workerData));
    return worker;
  }
  function onStartupTimeout(workerData) {
    workerData.startupTimeout = null;
    if (workerData.workerAlive) {
      return;
    }
    const { rejectResult, writer } = workerData;
    terminateWorker(workerData);
    workerData.worker = null;
    if (rejectResult) {
      const error = new Error(ERR_WORKER_STARTUP_TIMEOUT);
      error.workerStartupFailed = true;
      rejectResult(error);
      if (writer) {
        writer.releaseLock();
      }
    }
  }
  function clearStartupTimeout(workerData) {
    const { startupTimeout } = workerData;
    if (startupTimeout) {
      clearTimeout(startupTimeout);
      workerData.startupTimeout = null;
    }
  }
  function onWorkerError(event, workerData) {
    if (event.preventDefault) {
      event.preventDefault();
    }
    clearStartupTimeout(workerData);
    const { workerAlive, rejectResult, writer, onTaskFinished } = workerData;
    terminateWorker(workerData);
    if (!workerAlive) {
      workerData.worker = null;
    }
    let error = event.error || new Error(event.message || ERROR_EVENT_TYPE);
    if (!workerAlive) {
      error = Object.assign(new Error(error.message || ERROR_EVENT_TYPE), { workerStartupFailed: true });
      workerData.startupError = error;
    }
    if (rejectResult) {
      rejectResult(error);
      if (writer) {
        writer.releaseLock();
      }
      if (workerAlive) {
        onTaskFinished();
      }
    }
  }
  function sendMessage(message, { worker, writer }) {
    try {
      const { value } = message;
      if (value) {
        message.value = toExactUint8Array(value);
        try {
          worker.postMessage(message, [message.value.buffer]);
        } catch {
          worker.postMessage(message);
        }
      } else {
        worker.postMessage(message);
      }
    } catch (error) {
      if (writer) {
        writer.releaseLock();
      }
      throw error;
    }
  }
  async function onMessage({ data }, workerData) {
    const { type, value, messageId, result, error, errorValue } = data;
    const { reader, writer, resolveResult, rejectResult, onTaskFinished, generation } = workerData;
    const stale = () => workerData.generation != generation;
    try {
      if (error) {
        fail(getResponseError(error, errorValue));
      } else {
        if (type == MESSAGE_PULL) {
          const { value: value2, done } = await reader.read();
          if (!stale()) {
            sendMessage({ type: MESSAGE_DATA, value: value2, done, messageId }, workerData);
          }
        }
        if (type == MESSAGE_DATA) {
          const chunk = new Uint8Array(value);
          await writer.ready;
          await writer.write(chunk);
          if (!stale()) {
            sendMessage({ type: MESSAGE_ACK_DATA, messageId }, workerData);
          }
        }
        if (type == MESSAGE_CLOSE) {
          succeed(result);
        }
      }
    } catch (error2) {
      if (!stale()) {
        terminateWorker(workerData);
        fail(error2);
      }
    }
    function fail(error2) {
      if (!stale()) {
        rejectResult(error2);
        releaseWriter();
        if (!(isErrorObject(error2) && error2.codecImportFailed)) {
          onTaskFinished();
        }
      }
    }
    function succeed(result2) {
      if (!stale()) {
        resolveResult(result2);
        releaseWriter();
        onTaskFinished();
      }
    }
    function releaseWriter() {
      if (writer) {
        writer.releaseLock();
      }
    }
  }
  function getResponseError(errorData, errorValue) {
    const { message, stack, code, name, outputSize, cause, codecImportFailed } = errorData;
    let responseError;
    if (errorValue) {
      responseError = errorValue.value;
    } else {
      responseError = Object.assign(new Error(message), { stack, code, name });
    }
    if (isErrorObject(responseError)) {
      try {
        if (outputSize !== UNDEFINED_VALUE) {
          responseError.outputSize = outputSize;
        }
        if (codecImportFailed) {
          responseError.codecImportFailed = true;
        }
        if (cause) {
          if (!isErrorObject(responseError.cause)) {
            responseError.cause = Object.assign(new Error(cause.message), { name: cause.name });
          }
          if (cause.code !== UNDEFINED_VALUE && responseError.cause.code !== cause.code) {
            responseError.cause.code = cause.code;
          }
        }
        if (errorValue) {
          if (responseError.name !== name) {
            responseError.name = name;
          }
          if (responseError.code !== code) {
            responseError.code = code;
          }
        }
      } catch {
      }
    }
    return responseError;
  }

  // node_modules/@zip.js/zip.js/lib/zip-core-reader.js
  init_zip_reader();

  // node_modules/@zip.js/zip.js/lib/zip-core-writer.js
  init_define_AOS_BUNDLED_IMAGES();

  // node_modules/@zip.js/zip.js/lib/core/zip-writer.js
  init_define_AOS_BUNDLED_IMAGES();
  init_constants();
  init_configuration();
  init_codec_registry();
  init_codec_worker();
  init_codec_pool();
  init_io();
  init_encode_text();
  init_array();
  init_warnings();
  init_compatible_streams();
  init_error();
  init_zip_entry();
  init_options();
  var ERR_DUPLICATED_NAME = "File already exists";
  var ERR_INVALID_COMMENT = "Zip file comment exceeds 64KB";
  var ERR_INVALID_COMMENT_TYPE = "Invalid zip file comment (must be a Uint8Array)";
  var ERR_INVALID_ENTRY_COMMENT = "File entry comment exceeds 64KB";
  var ERR_INVALID_ENTRY_COMMENT_TYPE = "Invalid file entry comment (must be a string)";
  var ERR_INVALID_DATE = "Invalid date (must be a valid Date instance)";
  var ERR_INVALID_ENTRY_NAME = "File entry name exceeds 64KB";
  var ERR_INVALID_VERSION = "Invalid version (must be integer 0..65535)";
  var ERR_INVALID_ENCRYPTION_STRENGTH = "The strength must equal 1, 2, or 3";
  var ERR_UNSUPPORTED_ENCRYPTION_USDZ = "Encryption is not supported in USDZ files";
  var ERR_UNSUPPORTED_SPLIT_USDZ = "Split zip files are not supported in USDZ files";
  var ERR_UNSUPPORTED_ENCRYPTION_PASS_THROUGH = "Encryption is not supported when the 'passThrough' option is set to true (use 'compressed' instead)";
  var ERR_INVALID_EXTRAFIELD = "Invalid extra field (must be a Map)";
  var ERR_INVALID_EXTRAFIELD_TYPE = "Invalid extra field type (must be integer 0..65535)";
  var ERR_INVALID_EXTRAFIELD_DATA_TYPE = "Invalid extra field data (must be a Uint8Array)";
  var ERR_INVALID_EXTRAFIELD_DATA = "Extra field data exceeds 64KB";
  var MIN_UNIX_TIME = -2147483648;
  var MAX_UNIX_TIME = 2147483647;
  var UNSET_NTFS_TIME = BigInt(0);
  var MIN_NTFS_TIME = BigInt(1);
  var MAX_NTFS_TIME = BigInt("0x7fffffffffffffff");
  var ERR_UNSUPPORTED_FORMAT = "Zip64 is not supported (set the 'zip64' option to 'true')";
  var ERR_UNDEFINED_UNCOMPRESSED_SIZE = "Undefined uncompressed size";
  var ERR_UNDEFINED_COMPRESSION_METHOD = "Undefined compression method";
  var ERR_UNDEFINED_CRC32 = "Undefined CRC32";
  var ERR_UNDEFINED_READER = "Undefined reader";
  var ERR_INVALID_READER = "Invalid reader (must be a Reader instance, a ReadableStream instance, or an object with a 'readable' property)";
  var ERR_ZIP_NOT_EMPTY = "Zip file not empty";
  var ERR_INVALID_UID = "Invalid uid (must be integer 0..2^32-1)";
  var ERR_INVALID_GID = "Invalid gid (must be integer 0..2^32-1)";
  var ERR_INVALID_UNIX_MODE = "Invalid UNIX mode (must be integer 0..65535)";
  var ERR_INVALID_UNIX_EXTRA_FIELD_TYPE = "Invalid unixExtraFieldType (must be 'infozip' or 'unix')";
  var ERR_INVALID_UNIX_ID_SIZE = "uid/gid must be 0..65535 for unixExtraFieldType 'unix' (use 'infozip' for larger ids)";
  var ERR_INVALID_MSDOS_ATTRIBUTES = "Invalid msdosAttributesRaw (must be integer 0..255)";
  var ERR_INVALID_EXTERNAL_FILE_ATTRIBUTES = "Invalid externalFileAttributes (must be a 32-bit integer)";
  var ERR_INVALID_INTERNAL_FILE_ATTRIBUTES = "Invalid internalFileAttributes (must be integer 0..65535)";
  var ERR_INVALID_MSDOS_DATA = "Invalid msdosAttributes (must be an object with boolean flags)";
  var ERR_INVALID_LEVEL = "Invalid level (must be integer 0..9)";
  var ERR_INVALID_UNCOMPRESSED_SIZE_OPTION = "Invalid uncompressedSize option (must be a non-negative integer)";
  var ERR_INVALID_SIGNATURE_DATA = "Signature data exceeds 64KB";
  var ERR_INVALID_ENTRY = "Invalid entry option (must be an entry returned by ZipReader#getEntries())";
  var ERR_ZIP_CRYPTO_LAST_MOD_DATE = "The last modification date of an entry encrypted with ZipCrypto cannot be changed when passThrough is set";
  var MIN_INT32 = -2147483648;
  var WARNING_COMPRESSION_UNAVAILABLE = "compression unavailable";
  var WARNING_CLAMPED_LAST_MODIFICATION_DATE = "clamped last modification date";
  var EXTRAFIELD_DATA_AES = new Uint8Array([7, 0, 2, 0, 65, 69, 3, 0, 0]);
  var EXTRAFIELD_OFFSET_AES_VENDOR_VERSION = 4;
  var EXTRAFIELD_OFFSET_AES_COMPRESSION_METHOD = 9;
  var EXTRAFIELD_USDZ_MAX_LENGTH = 67;
  var MIN_PRINTABLE_ASCII_CHARACTER_CODE = 32;
  var MAX_PRINTABLE_ASCII_CHARACTER_CODE = 126;
  var VENDOR_VERSION_AE_12 = 1;
  var INFOZIP_EXTRA_FIELD_TYPE = "infozip";
  var UNIX_EXTRA_FIELD_TYPE = "unix";
  var LEVEL_BY_BITFLAG_LEVEL = [8, 9, 5, 3];
  var MAX_LEVEL = 9;
  var ZipWriter = class {
    constructor(writer, options = {}) {
      writer = new GenericWriter(writer);
      const { availableSize = INFINITY_VALUE, maxSize = INFINITY_VALUE } = writer;
      const addSplitZipSignature = availableSize > 0 && availableSize !== INFINITY_VALUE && maxSize > 0 && maxSize !== INFINITY_VALUE;
      if (addSplitZipSignature && options[OPTION_USDZ]) {
        throw new Error(ERR_UNSUPPORTED_SPLIT_USDZ);
      }
      Object.assign(this, {
        writer,
        addSplitZipSignature,
        options,
        fileEntries: /* @__PURE__ */ new Map(),
        filenames: /* @__PURE__ */ new Set(),
        offset: options[OPTION_OFFSET] === UNDEFINED_VALUE ? writer.size || writer.writable.size || 0 : options[OPTION_OFFSET],
        initialOffset: options[OPTION_OFFSET] === UNDEFINED_VALUE ? 0 : options[OPTION_OFFSET] - (writer.size || writer.writable.size || 0),
        pendingAddFileCalls: /* @__PURE__ */ new Set(),
        pendingErrors: [],
        activeEntries: 0,
        pendingEntries: [],
        warnings: [],
        bufferedWrites: 0,
        directWrites: 0,
        lastFileEntry: UNDEFINED_VALUE,
        archiveClosed: false
      });
    }
    prependZip(reader) {
      return watchPromiseError(this, prependZipEntries(this, reader));
    }
    appendZip(reader, options = {}) {
      return watchPromiseError(this, appendZipEntries(this, reader, options));
    }
    add(name = "", reader, options = {}) {
      const zipWriter = this;
      const { pendingAddFileCalls } = zipWriter;
      const promiseAddFile = addFileEntry(zipWriter, name, reader, options);
      pendingAddFileCalls.add(promiseAddFile);
      const deletePendingAddFileCall = () => pendingAddFileCalls.delete(promiseAddFile);
      Promise.prototype.then.call(promiseAddFile, deletePendingAddFileCall, deletePendingAddFileCall);
      return watchPromiseError(zipWriter, promiseAddFile);
    }
    remove(entry) {
      const { filenames, fileEntries } = this;
      if (typeof entry == STRING_TYPE) {
        entry = fileEntries.get(entry);
      }
      if (entry && entry.filename !== UNDEFINED_VALUE) {
        const { filename } = entry;
        if (filenames.has(filename) && fileEntries.has(filename)) {
          filenames.delete(filename);
          fileEntries.delete(filename);
          return true;
        }
      }
      return false;
    }
    close(comment = EMPTY_UINT8_ARRAY, options = {}) {
      const zipWriter = this;
      if (zipWriter.archiveClosed) {
        return Promise.resolve(getWriterData(zipWriter.writer));
      }
      if (!zipWriter.pendingClose) {
        zipWriter.pendingClose = closeArchive(zipWriter, comment, options).finally(() => zipWriter.pendingClose = UNDEFINED_VALUE);
      }
      return zipWriter.pendingClose;
    }
    [SYMBOL_ASYNC_DISPOSE]() {
      return this.close();
    }
  };
  async function closeArchive(zipWriter, comment, options) {
    const { pendingAddFileCalls, writer } = zipWriter;
    const { writable } = writer;
    if (!(comment instanceof Uint8Array)) {
      throw new Error(ERR_INVALID_COMMENT_TYPE);
    }
    if (getLength(comment) > MAX_16_BITS) {
      throw new Error(ERR_INVALID_COMMENT);
    }
    while (pendingAddFileCalls.size) {
      await Promise.allSettled(Array.from(pendingAddFileCalls));
    }
    await Promise.allSettled(zipWriter.pendingErrors.map((watcher) => watcher.recorded));
    const unobservedWatchers = zipWriter.pendingErrors.filter((watcher) => watcher.failed && !watcher.observed);
    if (unobservedWatchers.length) {
      const unobservedErrors = unobservedWatchers.map((watcher) => watcher.error);
      unobservedWatchers.forEach((watcher) => watcher.observed = true);
      const [error] = unobservedErrors;
      try {
        error.entryErrors = unobservedErrors;
      } catch {
      }
      throw error;
    }
    await closeFile(zipWriter, comment, options);
    zipWriter.archiveClosed = true;
    const preventClose = !ownsWritable(writer) && getOptionValue2(zipWriter, options, OPTION_PREVENT_CLOSE);
    if (!preventClose) {
      await writable.getWriter().close();
    }
    return getWriterData(writer);
  }
  var WatchedPromise = class extends Promise {
    then(onFulfilled, onRejected) {
      const { watcher } = this;
      if (watcher) {
        watcher.observed = true;
      }
      return super.then(onFulfilled, onRejected);
    }
  };
  function getWriterData(writer) {
    return writer.getData ? writer.getData() : writer.writable;
  }
  function watchPromiseError(zipWriter, promise) {
    const watchedPromise = new WatchedPromise((resolve, reject) => Promise.prototype.then.call(promise, resolve, reject));
    const watcher = {};
    watchedPromise.watcher = watcher;
    watcher.recorded = Promise.prototype.then.call(
      watchedPromise,
      UNDEFINED_VALUE,
      (error) => Object.assign(watcher, { failed: true, error })
    );
    zipWriter.pendingErrors.push(watcher);
    return watchedPromise;
  }
  async function appendZipEntries(zipWriter, reader, options = {}) {
    const { pendingAddFileCalls, filenames, fileEntries } = zipWriter;
    const filter = checkFunctionOption(options.filter);
    const readerOptions = checkReaderOptionsObject(options.readerOptions);
    while (pendingAddFileCalls.size) {
      await Promise.allSettled(Array.from(pendingAddFileCalls));
    }
    let resolveAppendZip;
    const promiseAppendZip = new Promise((resolve) => resolveAppendZip = resolve);
    pendingAddFileCalls.add(promiseAppendZip);
    const appendedFilenames = [];
    let releaseLockWriter;
    try {
      reader = new GenericReader(reader);
      await initStream(reader);
      if (reader.size === UNDEFINED_VALUE || !reader.readUint8Array) {
        reader = new BlobReader(await streamToBlob(reader.readable));
        await initStream(reader);
      }
      const { ZipReader: ZipReader2, getEntryDataDescriptorLength: getEntryDataDescriptorLength2 } = await Promise.resolve().then(() => (init_zip_reader(), zip_reader_exports));
      const zipReader = new ZipReader2(reader, readerOptions);
      const keptEntries = [];
      let entries;
      try {
        entries = await zipReader.getEntries();
        for (const entry of entries) {
          if (!filter || await filter(entry, getExistingEntry(fileEntries, entry.filename))) {
            keptEntries.push(entry);
          }
        }
      } finally {
        await zipReader.close();
      }
      await initStream(zipWriter.writer);
      const { directoryOffset, entriesMissingZip64ExtraField } = zipReader;
      keptEntries.forEach((entry) => {
        const { filename } = entry;
        if (entriesMissingZip64ExtraField.has(entry)) {
          throw new Error(ERR_EXTRAFIELD_ZIP64_NOT_FOUND);
        }
        if (filenames.has(filename)) {
          throw new Error(ERR_DUPLICATED_NAME);
        }
        filenames.add(filename);
        appendedFilenames.push(filename);
      });
      zipWriter.writerLocked = true;
      const { lockWriter } = zipWriter;
      zipWriter.lockWriter = new Promise((resolve) => releaseLockWriter = () => {
        zipWriter.writerLocked = false;
        resolve();
      });
      await lockWriter;
      if (zipWriter.addSplitZipSignature) {
        delete zipWriter.addSplitZipSignature;
        if (filter || !await startsWithSplitZipSignature2(reader)) {
          await writeData(zipWriter.writer, getSplitZipSignatureArray());
          zipWriter.offset += SPLIT_ZIP_FILE_SIGNATURE_LENGTH;
        }
      }
      const entryPositions = await copyZipData(zipWriter, reader, entries, keptEntries, directoryOffset, Boolean(filter), getEntryDataDescriptorLength2);
      keptEntries.forEach((entry) => {
        const {
          version: version2,
          rawLastModDate,
          rawFilename,
          rawBitFlag,
          uncompressedSize,
          compressedSize,
          extraFieldZip64
        } = entry;
        let {
          compressionMethod,
          rawExtraField
        } = entry;
        rawExtraField = removeExtraFieldZip64(rawExtraField || EMPTY_UINT8_ARRAY);
        if (entry.extraFieldAES) {
          compressionMethod = COMPRESSION_METHOD_AES;
        }
        const extraFieldLength = getLength(rawExtraField);
        const zip64UncompressedSize = Boolean(extraFieldZip64) && extraFieldZip64.uncompressedSize !== UNDEFINED_VALUE;
        const zip64CompressedSize = Boolean(extraFieldZip64) && extraFieldZip64.compressedSize !== UNDEFINED_VALUE;
        const {
          headerArray,
          headerView
        } = getHeaderArrayData({
          version: version2,
          bitFlag: rawBitFlag,
          compressionMethod,
          uncompressedSize,
          compressedSize,
          rawLastModDate,
          rawFilename,
          zip64CompressedSize,
          zip64UncompressedSize,
          extraFieldLength
        });
        const { crc32 } = entry;
        if (crc32 !== UNDEFINED_VALUE) {
          setUint32(headerView, HEADER_OFFSET_SIGNATURE, crc32);
        }
        const { offset, diskNumberStart } = entryPositions.get(entry);
        fileEntries.set(entry.filename, Object.assign({}, entry, {
          zip64Enabled: true,
          zip64UncompressedSize,
          zip64CompressedSize,
          offset,
          diskNumberStart,
          zip64DiskNumberStart: false,
          rawExtraFieldZip64: EMPTY_UINT8_ARRAY,
          rawExtraFieldAES: EMPTY_UINT8_ARRAY,
          rawExtraFieldExtendedTimestamp: EMPTY_UINT8_ARRAY,
          rawExtraFieldNTFS: EMPTY_UINT8_ARRAY,
          rawExtraFieldUnix: EMPTY_UINT8_ARRAY,
          rawCentralExtraFieldUnix: EMPTY_UINT8_ARRAY,
          rawExtraField,
          rawCentralExtraField: EMPTY_UINT8_ARRAY,
          headerArray,
          headerView
        }));
      });
    } catch (error) {
      appendedFilenames.forEach((filename) => filenames.delete(filename));
      throw error;
    } finally {
      resolveAppendZip();
      pendingAddFileCalls.delete(promiseAppendZip);
      if (releaseLockWriter) {
        releaseLockWriter();
      }
    }
  }
  function getExistingEntry(fileEntries, filename) {
    const fileEntry = fileEntries.get(filename);
    return fileEntry ? new Entry(fileEntry) : UNDEFINED_VALUE;
  }
  async function prependZipEntries(zipWriter, reader) {
    if (zipWriter.filenames.size) {
      throw new Error(ERR_ZIP_NOT_EMPTY);
    }
    await appendZipEntries(zipWriter, reader);
  }
  async function addFileEntry(zipWriter, name, reader, options) {
    options = Object.assign({}, options);
    const entry = options[OPTION_ENTRY];
    if (entry !== UNDEFINED_VALUE) {
      const passThrough = checkPassThroughOption(getOptionValue2(zipWriter, options, OPTION_PASS_THROUGH));
      const { entryOptions, passThroughOptions } = getSourceEntryOptions(
        entry,
        passThrough,
        getOptionValue2(zipWriter, options, PROPERTY_NAME_LAST_MODIFICATION_DATE)
      );
      delete options[OPTION_ENTRY];
      options = Object.assign(entryOptions, passThroughOptions, options);
      if (passThrough === true && options[PROPERTY_NAME_ENCRYPTED] && options[PROPERTY_NAME_ZIPCRYPTO]) {
        if (passThroughOptions.dataDescriptor !== UNDEFINED_VALUE) {
          options[OPTION_DATA_DESCRIPTOR] = passThroughOptions.dataDescriptor;
        }
        checkZipCryptoDate(zipWriter, entry, options);
      }
    }
    if (getOptionValue2(zipWriter, options, PROPERTY_NAME_DIRECTORY) && !name.endsWith(DIRECTORY_SIGNATURE)) {
      name += DIRECTORY_SIGNATURE;
    }
    if (zipWriter.filenames.has(name)) {
      throw new Error(ERR_DUPLICATED_NAME);
    }
    zipWriter.filenames.add(name);
    if (zipWriter.activeEntries < getConfiguration().maxWorkers) {
      zipWriter.activeEntries++;
    } else {
      await new Promise((resolve) => zipWriter.pendingEntries.push(resolve));
    }
    try {
      return await addFile(zipWriter, name, reader, options);
    } catch (error) {
      zipWriter.filenames.delete(name);
      throw error;
    } finally {
      const pendingEntry = zipWriter.pendingEntries.shift();
      if (pendingEntry) {
        pendingEntry();
      } else {
        zipWriter.activeEntries--;
      }
    }
  }
  async function addFile(zipWriter, name, reader, options) {
    const attributesInfo = resolveAttributes(zipWriter, name, options);
    ({ name } = attributesInfo);
    const metadataInfo = resolveMetadata(zipWriter, name, options);
    const { comment } = metadataInfo;
    const extraField = options[PROPERTY_NAME_EXTRA_FIELD];
    zipWriter.fileEntries.set(name, UNDEFINED_VALUE);
    const previousFileEntry = zipWriter.lastFileEntry;
    const pendingFileEntry = {};
    let releaseLockFileEntry;
    if (metadataInfo.resolvedOptions.keepOrder) {
      pendingFileEntry.lockFileEntry = new Promise((resolve) => releaseLockFileEntry = resolve);
    }
    zipWriter.lastFileEntry = pendingFileEntry;
    let fileEntry;
    try {
      const { resolvedOptions } = metadataInfo;
      if (resolvedOptions.level != 0 && resolvedOptions.compressionMethod === UNDEFINED_VALUE && !resolvedOptions.passThroughCompression && !await supportsDeflate(getConfiguration())) {
        resolvedOptions.level = 0;
        addWarning(zipWriter.warnings, WARNING_COMPRESSION_UNAVAILABLE, name);
      }
      const sizesInfo = await resolveSizes(zipWriter, reader, metadataInfo, options);
      ({ reader } = sizesInfo);
      const diskOffset = getDiskOffset2(zipWriter.writer);
      const diskNumber = getDiskNumber(zipWriter.writer);
      let crc32 = options.crc32 === UNDEFINED_VALUE ? options[PROPERTY_NAME_SIGNATURE] : options.crc32;
      const storesAE2 = sizesInfo.resolvedOptions.encrypted && !resolvedOptions.zipCrypto;
      if (resolvedOptions.passThroughCompression && !resolvedOptions.passThroughEncryption && storesAE2) {
        crc32 = UNDEFINED_VALUE;
      }
      if (resolvedOptions.passThroughCompression && reader && !storesAE2 && crc32 === UNDEFINED_VALUE) {
        throw new Error(ERR_UNDEFINED_CRC32);
      }
      options = Object.assign({}, options, attributesInfo.resolvedOptions, metadataInfo.resolvedOptions, sizesInfo.resolvedOptions, {
        signature: options[PROPERTY_NAME_SIGNATURE],
        crc32,
        offset: zipWriter.offset - diskOffset,
        diskNumberStart: diskNumber,
        [OPTION_USDZ]: zipWriter.options[OPTION_USDZ]
      });
      const headerInfo = getHeaderInfo(options);
      if (headerInfo.lastModDateClamped) {
        addWarning(zipWriter.warnings, WARNING_CLAMPED_LAST_MODIFICATION_DATE, name);
      }
      const dataDescriptorInfo = getDataDescriptorInfo(options);
      const metadataSize = getLength(headerInfo.localHeaderArray, dataDescriptorInfo.dataDescriptorArray);
      fileEntry = await getFileEntry(zipWriter, name, reader, {
        headerInfo,
        dataDescriptorInfo,
        metadataSize,
        fileEntry: pendingFileEntry,
        previousFileEntry,
        releaseLockFileEntry
      }, options);
    } catch (error) {
      zipWriter.fileEntries.delete(name);
      throw error;
    } finally {
      if (releaseLockFileEntry) {
        releaseLockFileEntry(previousFileEntry && previousFileEntry.lockFileEntry);
      }
    }
    Object.assign(fileEntry, {
      name,
      comment,
      extraField
    });
    return new Entry(fileEntry);
  }
  function getSourceEntryOptions(entry, passThrough, lastModDateOverride) {
    if (entry === null || typeof entry != OBJECT_TYPE || Array.isArray(entry)) {
      throw new Error(ERR_INVALID_ENTRY);
    }
    const {
      externalFileAttributes,
      versionMadeBy,
      comment,
      lastModDate,
      rawLastModDate,
      creationDate,
      lastAccessDate,
      uncompressedSize,
      encrypted,
      zipCrypto,
      crc32,
      compressionMethod,
      extraFieldAES,
      extraFieldUnix,
      internalFileAttributes,
      extraField,
      bitFlag,
      version: version2,
      directory,
      uid,
      gid
    } = entry;
    const entryOptions = {
      externalFileAttributes,
      versionMadeBy,
      comment,
      lastModDate,
      creationDate,
      lastAccessDate,
      internalFileAttributes,
      directory
    };
    if (bitFlag && bitFlag.languageEncodingFlag) {
      entryOptions[OPTION_USE_UNICODE_FILE_NAMES] = true;
    }
    const userExtraField = getUserExtraField(extraField);
    if (userExtraField) {
      entryOptions[PROPERTY_NAME_EXTRA_FIELD] = userExtraField;
    }
    if (uid !== UNDEFINED_VALUE || gid !== UNDEFINED_VALUE) {
      Object.assign(entryOptions, {
        uid,
        gid,
        unixExtraFieldType: extraFieldUnix ? UNIX_EXTRA_FIELD_TYPE : INFOZIP_EXTRA_FIELD_TYPE
      });
    }
    const passThroughOptions = {};
    if (passThrough && !directory) {
      if (passThrough !== PASS_THROUGH_COMPRESSED || !encrypted) {
        entryOptions[PROPERTY_NAME_VERSION] = version2;
      }
      Object.assign(passThroughOptions, {
        uncompressedSize,
        crc32,
        compressionMethod
      });
      if (passThrough !== PASS_THROUGH_COMPRESSED) {
        if (encrypted && entry.rawBitFlag & BITFLAG_STRONG_ENCRYPTION) {
          throw new Error(ERR_UNSUPPORTED_ENCRYPTION);
        }
        Object.assign(passThroughOptions, {
          encrypted,
          zipCrypto,
          encryptionStrength: extraFieldAES ? extraFieldAES.strength : UNDEFINED_VALUE
        });
      }
      if (bitFlag) {
        passThroughOptions.dataDescriptor = bitFlag.dataDescriptor;
        passThroughOptions[OPTION_LEVEL] = LEVEL_BY_BITFLAG_LEVEL[bitFlag.level];
      }
      if (lastModDateOverride === UNDEFINED_VALUE) {
        passThroughOptions.rawLastModDate = rawLastModDate;
      }
    }
    return { entryOptions, passThroughOptions };
  }
  function checkZipCryptoDate(zipWriter, { rawLastModDate }, options) {
    if (options[OPTION_DATA_DESCRIPTOR] === false) {
      return;
    }
    const newRawLastModDate = getOptionValue2(zipWriter, options, PROPERTY_NAME_RAW_LAST_MODIFICATION_DATE);
    const timeHighByte = newRawLastModDate === UNDEFINED_VALUE ? getDosTimeHighByte(getDateOptionValue(zipWriter, options, PROPERTY_NAME_LAST_MODIFICATION_DATE, /* @__PURE__ */ new Date())) : newRawLastModDate >>> 8 & MAX_8_BITS;
    if (rawLastModDate !== UNDEFINED_VALUE && timeHighByte != (rawLastModDate >>> 8 & MAX_8_BITS)) {
      throw new Error(ERR_ZIP_CRYPTO_LAST_MOD_DATE);
    }
  }
  function getDosTimeHighByte(lastModDate) {
    let dosLastModDate = new Date(Math.ceil(Math.floor(lastModDate.getTime() / 1e3) / 2) * 2e3);
    if (dosLastModDate < MIN_DATE) {
      dosLastModDate = MIN_DATE;
    } else if (dosLastModDate > MAX_DATE) {
      dosLastModDate = MAX_DATE;
    }
    return (dosLastModDate.getHours() << 3 | dosLastModDate.getMinutes() >> 3) & MAX_8_BITS;
  }
  function resolveAttributes(zipWriter, name, options) {
    let msDosCompatible = getOptionValue2(zipWriter, options, PROPERTY_NAME_MS_DOS_COMPATIBLE);
    let versionMadeBy = getNumberOptionValue(zipWriter, options, PROPERTY_NAME_VERSION_MADE_BY, msDosCompatible ? VERSION_MADE_BY_MSDOS : VERSION_MADE_BY_UNIX);
    const executable = getOptionValue2(zipWriter, options, PROPERTY_NAME_EXECUTABLE);
    const uid = getNumberOptionValue(zipWriter, options, PROPERTY_NAME_UID);
    const gid = getNumberOptionValue(zipWriter, options, PROPERTY_NAME_GID);
    let unixMode = getNumberOptionValue(zipWriter, options, PROPERTY_NAME_UNIX_MODE);
    let unixExtraFieldType = getOptionValue2(zipWriter, options, OPTION_UNIX_EXTRA_FIELD_TYPE);
    const setuid = getOptionValue2(zipWriter, options, PROPERTY_NAME_SETUID);
    const setgid = getOptionValue2(zipWriter, options, PROPERTY_NAME_SETGID);
    const sticky = getOptionValue2(zipWriter, options, PROPERTY_NAME_STICKY);
    checkInteger(versionMadeBy, MAX_16_BITS, ERR_INVALID_VERSION);
    checkIntegerOption(uid, MAX_32_BITS, ERR_INVALID_UID);
    checkIntegerOption(gid, MAX_32_BITS, ERR_INVALID_GID);
    checkIntegerOption(unixMode, MAX_16_BITS, ERR_INVALID_UNIX_MODE);
    if (unixExtraFieldType !== UNDEFINED_VALUE && unixExtraFieldType !== INFOZIP_EXTRA_FIELD_TYPE && unixExtraFieldType !== UNIX_EXTRA_FIELD_TYPE) {
      throw new Error(ERR_INVALID_UNIX_EXTRA_FIELD_TYPE);
    }
    if (unixExtraFieldType === UNIX_EXTRA_FIELD_TYPE && (uid !== UNDEFINED_VALUE && uid > MAX_16_BITS || gid !== UNDEFINED_VALUE && gid > MAX_16_BITS)) {
      throw new Error(ERR_INVALID_UNIX_ID_SIZE);
    }
    if (unixExtraFieldType === UNDEFINED_VALUE && (uid !== UNDEFINED_VALUE || gid !== UNDEFINED_VALUE)) {
      unixExtraFieldType = INFOZIP_EXTRA_FIELD_TYPE;
    }
    let msdosAttributesRaw = getNumberOptionValue(zipWriter, options, PROPERTY_NAME_MSDOS_ATTRIBUTES_RAW);
    let msdosAttributes = getOptionValue2(zipWriter, options, PROPERTY_NAME_MSDOS_ATTRIBUTES) || UNDEFINED_VALUE;
    const hasUnixMetadata = uid !== UNDEFINED_VALUE || gid !== UNDEFINED_VALUE || unixMode !== UNDEFINED_VALUE || unixExtraFieldType || executable;
    const hasMsDosProvided = msdosAttributesRaw !== UNDEFINED_VALUE || msdosAttributes !== UNDEFINED_VALUE;
    if (hasUnixMetadata) {
      msDosCompatible = false;
      versionMadeBy = versionMadeBy & MAX_8_BITS | VERSION_MADE_BY_UNIX;
    } else if (hasMsDosProvided) {
      msDosCompatible = true;
      versionMadeBy = versionMadeBy & MAX_8_BITS;
    }
    checkIntegerOption(msdosAttributesRaw, MAX_8_BITS, ERR_INVALID_MSDOS_ATTRIBUTES);
    if (msdosAttributes && (typeof msdosAttributes !== OBJECT_TYPE || Array.isArray(msdosAttributes))) {
      throw new Error(ERR_INVALID_MSDOS_DATA);
    }
    let externalFileAttributes = getNumberOptionValue(zipWriter, options, PROPERTY_NAME_EXTERNAL_FILE_ATTRIBUTES);
    const externalFileAttributesProvided = externalFileAttributes !== UNDEFINED_VALUE;
    if (externalFileAttributesProvided && (!Number.isInteger(externalFileAttributes) || externalFileAttributes < MIN_INT32 || externalFileAttributes > MAX_32_BITS)) {
      throw new Error(ERR_INVALID_EXTERNAL_FILE_ATTRIBUTES);
    }
    externalFileAttributes >>>= 0;
    if (!options[PROPERTY_NAME_DIRECTORY] && name.endsWith(DIRECTORY_SIGNATURE)) {
      options[PROPERTY_NAME_DIRECTORY] = true;
    }
    const directory = getOptionValue2(zipWriter, options, PROPERTY_NAME_DIRECTORY);
    if (directory) {
      if (!name.endsWith(DIRECTORY_SIGNATURE)) {
        name += DIRECTORY_SIGNATURE;
      }
      if (!externalFileAttributesProvided) {
        externalFileAttributes = FILE_ATTR_MSDOS_DIR_MASK;
        if (!msDosCompatible) {
          externalFileAttributes |= (FILE_ATTR_UNIX_TYPE_DIR | FILE_ATTR_UNIX_EXECUTABLE_MASK | FILE_ATTR_UNIX_DEFAULT_MASK) << 16;
        }
      }
    } else if (!msDosCompatible && !externalFileAttributesProvided) {
      if (executable) {
        externalFileAttributes = (FILE_ATTR_UNIX_EXECUTABLE_MASK | FILE_ATTR_UNIX_DEFAULT_MASK) << 16;
      } else {
        externalFileAttributes = FILE_ATTR_UNIX_DEFAULT_MASK << 16;
      }
    }
    if (!msDosCompatible) {
      const unixModeProvided = unixMode !== UNDEFINED_VALUE || Boolean(setuid || setgid || sticky);
      const defaultUnixMode = externalFileAttributes >> 16 & MAX_16_BITS;
      unixMode = unixMode === UNDEFINED_VALUE ? defaultUnixMode : unixMode & MAX_16_BITS;
      if (setuid) {
        unixMode |= FILE_ATTR_UNIX_SETUID_MASK;
      }
      if (setgid) {
        unixMode |= FILE_ATTR_UNIX_SETGID_MASK;
      }
      if (sticky) {
        unixMode |= FILE_ATTR_UNIX_STICKY_MASK;
      }
      if (!externalFileAttributesProvided || unixModeProvided) {
        if (directory) {
          unixMode = unixMode & ~FILE_ATTR_UNIX_TYPE_MASK | FILE_ATTR_UNIX_TYPE_DIR;
        } else if (!(unixMode & FILE_ATTR_UNIX_TYPE_MASK)) {
          unixMode |= FILE_ATTR_UNIX_TYPE_FILE;
        }
        externalFileAttributes = ((unixMode & MAX_16_BITS) << 16 | externalFileAttributes & MAX_16_BITS) >>> 0;
      }
    }
    if (hasMsDosProvided) {
      if (msdosAttributesRaw === UNDEFINED_VALUE) {
        msdosAttributesRaw = encodeMsdosAttributes(msdosAttributes);
      }
      const preservedBits = directory ? ~MAX_8_BITS | FILE_ATTR_MSDOS_DIR_MASK : ~MAX_8_BITS;
      externalFileAttributes = (externalFileAttributes & preservedBits | msdosAttributesRaw) >>> 0;
    }
    msdosAttributesRaw = externalFileAttributes & MAX_8_BITS;
    msdosAttributes = decodeMsdosAttributes(msdosAttributesRaw);
    const unixExternalUpper = externalFileAttributes >> 16 & MAX_16_BITS;
    const unixFileType = unixExternalUpper & FILE_ATTR_UNIX_TYPE_MASK;
    const symlink = unixFileType == FILE_ATTR_UNIX_TYPE_SYMLINK;
    return {
      name,
      resolvedOptions: {
        executable: !directory && !symlink && unixFileType != FILE_ATTR_UNIX_TYPE_DIR && Boolean(unixExternalUpper & FILE_ATTR_UNIX_EXECUTABLE_MASK),
        versionMadeBy,
        msDosCompatible: versionMadeBy >> 8 == 0,
        externalFileAttributes,
        unixExternalUpper,
        uid,
        gid,
        unixMode: unixExternalUpper || UNDEFINED_VALUE,
        unixExtraFieldType,
        symlink,
        setuid: Boolean(unixExternalUpper & FILE_ATTR_UNIX_SETUID_MASK),
        setgid: Boolean(unixExternalUpper & FILE_ATTR_UNIX_SETGID_MASK),
        sticky: Boolean(unixExternalUpper & FILE_ATTR_UNIX_STICKY_MASK),
        msdosAttributesRaw,
        msdosAttributes
      }
    };
  }
  function resolveMetadata(zipWriter, name, options) {
    const encode = getFunctionOptionValue2(zipWriter, options, OPTION_ENCODE_TEXT) || encodeText;
    let rawFilename = encode(name, TEXT_TYPE_FILENAME);
    if (rawFilename === UNDEFINED_VALUE) {
      rawFilename = encodeText(name);
    }
    if (getLength(rawFilename) > MAX_16_BITS) {
      throw new Error(ERR_INVALID_ENTRY_NAME);
    }
    const comment = options[PROPERTY_NAME_COMMENT] || "";
    if (typeof comment != STRING_TYPE) {
      throw new Error(ERR_INVALID_ENTRY_COMMENT_TYPE);
    }
    let rawComment = encode(comment, TEXT_TYPE_COMMENT);
    if (rawComment === UNDEFINED_VALUE) {
      rawComment = encodeText(comment);
    }
    if (getLength(rawComment) > MAX_16_BITS) {
      throw new Error(ERR_INVALID_ENTRY_COMMENT);
    }
    const version2 = getNumberOptionValue(zipWriter, options, PROPERTY_NAME_VERSION);
    checkIntegerOption(version2, MAX_16_BITS, ERR_INVALID_VERSION);
    const lastModDate = getDateOptionValue(zipWriter, options, PROPERTY_NAME_LAST_MODIFICATION_DATE, /* @__PURE__ */ new Date());
    const rawLastModDate = getOptionValue2(zipWriter, options, PROPERTY_NAME_RAW_LAST_MODIFICATION_DATE);
    const lastAccessDate = getDateOptionValue(zipWriter, options, PROPERTY_NAME_LAST_ACCESS_DATE);
    const creationDate = getDateOptionValue(zipWriter, options, PROPERTY_NAME_CREATION_DATE);
    const internalFileAttributes = getNumberOptionValue(zipWriter, options, PROPERTY_NAME_INTERNAL_FILE_ATTRIBUTES, 0);
    checkInteger(internalFileAttributes, MAX_16_BITS, ERR_INVALID_INTERNAL_FILE_ATTRIBUTES);
    const passThrough = checkPassThroughOption(getOptionValue2(zipWriter, options, OPTION_PASS_THROUGH));
    const passThroughCompression = Boolean(passThrough);
    const passThroughEncryption = passThrough === true;
    let password = getOptionValue2(zipWriter, options, OPTION_PASSWORD);
    let rawPassword = getOptionValue2(zipWriter, options, OPTION_RAW_PASSWORD);
    checkPasswordOption(password, rawPassword);
    password = password && password.length ? password : UNDEFINED_VALUE;
    rawPassword = rawPassword && rawPassword.length ? rawPassword : UNDEFINED_VALUE;
    const encryptionStrength = getNumberOptionValue(zipWriter, options, OPTION_ENCRYPTION_STRENGTH, 3);
    const zipCrypto = getOptionValue2(zipWriter, options, PROPERTY_NAME_ZIPCRYPTO);
    const extendedTimestamp = getOptionValue2(zipWriter, options, OPTION_EXTENDED_TIMESTAMP, true);
    const ntfsTimestamp = getOptionValue2(zipWriter, options, OPTION_NTFS_TIMESTAMP);
    const keepOrder = getOptionValue2(zipWriter, options, OPTION_KEEP_ORDER, true);
    const useWebWorkers = getOptionValue2(zipWriter, options, OPTION_USE_WEB_WORKERS);
    const bufferedWrite = getOptionValue2(zipWriter, options, OPTION_BUFFERED_WRITE);
    const createTempStream = getFunctionOptionValue2(zipWriter, options, OPTION_CREATE_TEMP_STREAM);
    const dataDescriptorSignature = getOptionValue2(zipWriter, options, OPTION_DATA_DESCRIPTOR_SIGNATURE, true);
    const signal = checkSignalOption(getOptionValue2(zipWriter, options, OPTION_SIGNAL));
    throwIfAborted(signal);
    const useUnicodeFileNames = getOptionValue2(
      zipWriter,
      options,
      OPTION_USE_UNICODE_FILE_NAMES,
      !isPrintableASCIIText(rawFilename) || !isPrintableASCIIText(rawComment)
    );
    const compressionMethod = getOptionValue2(zipWriter, options, PROPERTY_NAME_COMPRESSION_METHOD);
    const registeredCodec = passThroughCompression || compressionMethod === UNDEFINED_VALUE ? UNDEFINED_VALUE : getRegisteredCodec(compressionMethod);
    if (!passThroughCompression && compressionMethod !== UNDEFINED_VALUE && compressionMethod !== COMPRESSION_METHOD_STORE && compressionMethod !== COMPRESSION_METHOD_DEFLATE && !registeredCodec) {
      throw new Error(ERR_UNSUPPORTED_COMPRESSION);
    }
    let level = getNumberOptionValue(zipWriter, options, OPTION_LEVEL);
    checkIntegerOption(level, MAX_LEVEL, ERR_INVALID_LEVEL);
    if (zipWriter.options[OPTION_USDZ]) {
      if (password !== UNDEFINED_VALUE || rawPassword !== UNDEFINED_VALUE) {
        throw new Error(ERR_UNSUPPORTED_ENCRYPTION_USDZ);
      }
      if (level === UNDEFINED_VALUE && compressionMethod === UNDEFINED_VALUE) {
        level = 0;
      }
    }
    if (passThroughCompression) {
      level = toNumber(options[OPTION_LEVEL]);
    }
    let useCompressionStream = getOptionValue2(zipWriter, options, OPTION_USE_COMPRESSION_STREAM);
    let dataDescriptor = getOptionValue2(zipWriter, options, OPTION_DATA_DESCRIPTOR);
    if (bufferedWrite && dataDescriptor === UNDEFINED_VALUE) {
      dataDescriptor = false;
    }
    if (dataDescriptor === UNDEFINED_VALUE || zipCrypto && !passThroughEncryption) {
      dataDescriptor = true;
    }
    if (level !== UNDEFINED_VALUE && level != 6) {
      useCompressionStream = false;
    }
    const zip64 = getOptionValue2(zipWriter, options, PROPERTY_NAME_ZIP64);
    if (!zipCrypto && (password !== UNDEFINED_VALUE || rawPassword !== UNDEFINED_VALUE) && !(Number.isInteger(encryptionStrength) && encryptionStrength >= 1 && encryptionStrength <= 3)) {
      throw new Error(ERR_INVALID_ENCRYPTION_STRENGTH);
    }
    const rawExtraField = serializeExtraField(options[PROPERTY_NAME_EXTRA_FIELD]);
    const rawLocalExtraField = serializeExtraField(options[OPTION_LOCAL_EXTRA_FIELD]);
    const rawCentralExtraField = serializeExtraField(options[OPTION_CENTRAL_EXTRA_FIELD]);
    return {
      comment,
      resolvedOptions: {
        rawFilename,
        rawComment,
        version: version2,
        lastModDate,
        rawLastModDate,
        lastAccessDate,
        creationDate,
        internalFileAttributes,
        passThroughCompression,
        passThroughEncryption,
        password,
        rawPassword,
        encryptionStrength,
        zipCrypto,
        extendedTimestamp,
        ntfsTimestamp,
        keepOrder,
        useWebWorkers,
        bufferedWrite,
        createTempStream,
        dataDescriptorSignature,
        signal,
        useUnicodeFileNames,
        compressionMethod,
        format: registeredCodec ? registeredCodec.format : UNDEFINED_VALUE,
        codecURI: registeredCodec ? registeredCodec.codecURI : UNDEFINED_VALUE,
        codecVersionNeeded: registeredCodec ? registeredCodec.versionNeeded : UNDEFINED_VALUE,
        level,
        useCompressionStream,
        dataDescriptor,
        zip64,
        rawExtraField,
        rawLocalExtraField,
        rawCentralExtraField
      }
    };
  }
  function serializeExtraField(extraField) {
    if (!extraField) {
      return EMPTY_UINT8_ARRAY;
    }
    if (!(extraField instanceof Map)) {
      throw new Error(ERR_INVALID_EXTRAFIELD);
    }
    let extraFieldSize = 0;
    let offset = 0;
    extraField.forEach((data, type) => {
      checkInteger(type, MAX_16_BITS, ERR_INVALID_EXTRAFIELD_TYPE);
      if (!(data instanceof Uint8Array)) {
        throw new Error(ERR_INVALID_EXTRAFIELD_DATA_TYPE);
      }
      if (getLength(data) > MAX_16_BITS) {
        throw new Error(ERR_INVALID_EXTRAFIELD_DATA);
      }
      extraFieldSize += 4 + getLength(data);
    });
    const rawExtraField = new Uint8Array(extraFieldSize);
    const rawExtraFieldView = getDataView(rawExtraField);
    extraField.forEach((data, type) => {
      setUint16(rawExtraFieldView, offset, type);
      setUint16(rawExtraFieldView, offset + 2, getLength(data));
      arraySet(rawExtraField, data, offset + 4);
      offset += 4 + getLength(data);
    });
    return rawExtraField;
  }
  async function resolveSizes(zipWriter, reader, { resolvedOptions: metadata }, options) {
    if (metadata.passThroughCompression && !reader && !getOptionValue2(zipWriter, options, PROPERTY_NAME_DIRECTORY)) {
      throw new Error(ERR_UNDEFINED_READER);
    }
    let contentSize;
    if (reader) {
      reader = new GenericReader(reader);
      await initStream(reader);
      if (!reader.readUint8Array && !reader.readable) {
        throw new Error(ERR_INVALID_READER);
      }
      ({ size: contentSize } = reader);
    }
    return Object.assign({ reader }, resolveEntrySizes(zipWriter, Boolean(reader), contentSize, metadata, options));
  }
  function resolveEntrySizes(zipWriter, hasContent, contentSize, metadata, options) {
    const { passThroughCompression, passThroughEncryption, zipCrypto, password, rawPassword, encryptionStrength } = metadata;
    let { dataDescriptor, zip64, level, compressionMethod } = metadata;
    let maximumCompressedSize = 0;
    let uncompressedSize = 0;
    let unknownSize = false;
    const uncompressedSizeOption = toNumber(options[PROPERTY_NAME_UNCOMPRESSED_SIZE]);
    checkIntegerOption(uncompressedSizeOption, Number.MAX_SAFE_INTEGER, ERR_INVALID_UNCOMPRESSED_SIZE_OPTION);
    if (passThroughCompression && hasContent) {
      uncompressedSize = uncompressedSizeOption;
      if (uncompressedSize === UNDEFINED_VALUE) {
        throw new Error(ERR_UNDEFINED_UNCOMPRESSED_SIZE);
      }
      if (compressionMethod === UNDEFINED_VALUE) {
        throw new Error(ERR_UNDEFINED_COMPRESSION_METHOD);
      }
    }
    const zip64Enabled = zip64 === true;
    const encrypted = getOptionValue2(zipWriter, options, PROPERTY_NAME_ENCRYPTED);
    if (hasContent && passThroughEncryption && !encrypted && getLength(password, rawPassword)) {
      throw new Error(ERR_UNSUPPORTED_ENCRYPTION_PASS_THROUGH);
    }
    const encryptedEntry = hasContent && (Boolean(password && getLength(password) || rawPassword && getLength(rawPassword)) || passThroughEncryption && encrypted);
    if (!hasContent) {
      level = 0;
      compressionMethod = COMPRESSION_METHOD_STORE;
    }
    const encryptionOverhead = getEncryptionOverhead(encryptedEntry, zipCrypto, encryptionStrength);
    if (hasContent) {
      if (!passThroughCompression) {
        const expectedSize = contentSize === UNDEFINED_VALUE ? uncompressedSizeOption : contentSize;
        if (expectedSize === UNDEFINED_VALUE) {
          if (zip64 || zip64 === UNDEFINED_VALUE) {
            zip64 = unknownSize = true;
            maximumCompressedSize = MAX_32_BITS + 1;
          }
        } else {
          options.uncompressedSize = uncompressedSize = expectedSize;
          maximumCompressedSize = (isCompressed(compressionMethod, level) ? getMaximumCompressedSize(uncompressedSize) : uncompressedSize) + encryptionOverhead;
        }
      } else {
        options.uncompressedSize = uncompressedSize;
        maximumCompressedSize = contentSize === UNDEFINED_VALUE ? getMaximumCompressedSize(uncompressedSize) + encryptionOverhead : contentSize + (passThroughEncryption ? 0 : encryptionOverhead);
      }
    }
    const emptyEntry = !encryptedEntry && (!hasContent || contentSize === 0 && !passThroughCompression) && !isCompressed(compressionMethod, level);
    const crc32Provided = options.crc32 !== UNDEFINED_VALUE || options[PROPERTY_NAME_SIGNATURE] !== UNDEFINED_VALUE;
    const completeHeader = passThroughCompression && hasContent && contentSize !== UNDEFINED_VALUE && !(encryptedEntry && zipCrypto) && (crc32Provided || encryptedEntry && !zipCrypto);
    if ((emptyEntry || completeHeader) && getOptionValue2(zipWriter, options, OPTION_DATA_DESCRIPTOR) === UNDEFINED_VALUE) {
      dataDescriptor = false;
    }
    const zip64UncompressedSize = zip64Enabled || unknownSize || uncompressedSize >= MAX_32_BITS;
    const zip64CompressedSize = zip64Enabled || maximumCompressedSize >= MAX_32_BITS;
    if (zip64UncompressedSize || zip64CompressedSize) {
      if (zip64 === false) {
        throw new Error(ERR_UNSUPPORTED_FORMAT);
      } else {
        zip64 = true;
      }
    }
    zip64 = zip64 || false;
    return {
      maximumCompressedSize,
      resolvedOptions: {
        dataDescriptor,
        emptyEntry,
        completeHeader,
        knownCompressedSize: completeHeader ? maximumCompressedSize : UNDEFINED_VALUE,
        zip64,
        zip64Enabled,
        unknownSize,
        zip64UncompressedSize,
        zip64CompressedSize,
        uncompressedSize,
        level,
        compressionMethod,
        encrypted: encryptedEntry
      }
    };
  }
  async function getFileEntry(zipWriter, name, reader, entryInfo, options) {
    const {
      fileEntries,
      writer
    } = zipWriter;
    const {
      keepOrder,
      dataDescriptor,
      emptyEntry,
      completeHeader,
      signal
    } = options;
    const {
      headerInfo,
      fileEntry: pendingFileEntry,
      previousFileEntry,
      releaseLockFileEntry
    } = entryInfo;
    const usdz = zipWriter.options[OPTION_USDZ];
    let fileEntry = pendingFileEntry;
    let bufferedWrite;
    let directWrite;
    let releaseLockWriter;
    let writingBufferedEntryData;
    let writingEntryData;
    let writerSizeBeforeEntry;
    let flushedBufferedSize = 0;
    let fileWriter;
    const lockPreviousFileEntry = keepOrder && previousFileEntry ? previousFileEntry.lockFileEntry : UNDEFINED_VALUE;
    fileEntries.set(name, fileEntry);
    try {
      if (options.bufferedWrite || !keepOrder || zipWriter.writerLocked || zipWriter.bufferedWrites || zipWriter.directWrites || !dataDescriptor && !emptyEntry && !completeHeader) {
        bufferedWrite = true;
        zipWriter.bufferedWrites++;
        if (options.createTempStream) {
          fileWriter = await options.createTempStream();
        } else {
          fileWriter = new TransformStream(UNDEFINED_VALUE, UNDEFINED_VALUE, { highWaterMark: INFINITY_VALUE });
        }
        fileWriter.size = 0;
        await initStream(writer);
      } else {
        directWrite = true;
        zipWriter.directWrites++;
        fileWriter = writer;
        await lockPreviousFileEntry;
        await requestLockWriter();
      }
      await initStream(fileWriter);
      const diskOffset = getDiskOffset2(writer);
      if (zipWriter.addSplitZipSignature && !bufferedWrite) {
        await writeSplitZipSignature(zipWriter, writer);
      }
      if (usdz && !bufferedWrite) {
        appendExtraFieldUSDZ(entryInfo, zipWriter.offset - diskOffset);
      }
      const { localHeaderArray } = headerInfo;
      if (!bufferedWrite) {
        await skipDiskIfNeeded();
      }
      const diskNumberStart = getDiskNumber(writer);
      const entryOffset = getSegmentOffset(zipWriter, writer);
      fileEntry.diskNumberStart = diskNumberStart;
      if (!bufferedWrite) {
        writingEntryData = true;
        writerSizeBeforeEntry = writer.size;
        await writeData(fileWriter, localHeaderArray);
      }
      fileEntry = await createFileEntry(reader, fileWriter, fileEntry, entryInfo, getConfiguration(), options);
      if (!bufferedWrite) {
        writingEntryData = false;
      }
      fileEntries.set(name, fileEntry);
      fileEntry.filename = name;
      if (bufferedWrite) {
        await Promise.all([fileWriter.writable.getWriter().close(), lockPreviousFileEntry]);
        await requestLockWriter();
        if (zipWriter.addSplitZipSignature) {
          await writeSplitZipSignature(zipWriter, writer);
        }
        writingBufferedEntryData = true;
        writerSizeBeforeEntry = writer.size;
        await skipDiskIfNeeded();
        fileEntry.diskNumberStart = getDiskNumber(writer);
        fileEntry.offset = getSegmentOffset(zipWriter, writer);
        if (usdz) {
          const previousMetadataSize = entryInfo.metadataSize;
          appendExtraFieldUSDZ(entryInfo, zipWriter.offset - getDiskOffset2(writer));
          fileEntry.size += entryInfo.metadataSize - previousMetadataSize;
        }
        updateLocalHeader(fileEntry, headerInfo.localHeaderView, options);
        await writeData(writer, headerInfo.localHeaderArray);
        await flushBufferedData(fileWriter.readable, writer, signal, (chunkLength) => flushedBufferedSize += chunkLength);
        writer.size += fileWriter.size;
        writingBufferedEntryData = false;
      } else {
        fileEntry.diskNumberStart = diskNumberStart;
        fileEntry.offset = entryOffset;
      }
      zipWriter.offset += fileEntry.size;
      return fileEntry;
    } catch (error) {
      if (writingBufferedEntryData || writingEntryData) {
        zipWriter.hasCorruptedEntries = true;
        if (error) {
          try {
            error.corruptedEntry = true;
          } catch {
          }
        }
        zipWriter.offset += writer.size - writerSizeBeforeEntry;
        if (bufferedWrite) {
          zipWriter.offset += flushedBufferedSize;
        }
      }
      fileEntries.delete(name);
      throw error;
    } finally {
      if (bufferedWrite) {
        zipWriter.bufferedWrites--;
      }
      if (directWrite) {
        zipWriter.directWrites--;
      }
      if (releaseLockFileEntry) {
        releaseLockFileEntry(lockPreviousFileEntry);
      }
      if (releaseLockWriter) {
        releaseLockWriter();
      }
      if (bufferedWrite && fileWriter && fileWriter.dispose) {
        try {
          await fileWriter.dispose();
        } catch {
        }
      }
    }
    async function requestLockWriter() {
      zipWriter.writerLocked = true;
      const { lockWriter } = zipWriter;
      zipWriter.lockWriter = new Promise((resolve) => releaseLockWriter = () => {
        zipWriter.writerLocked = false;
        resolve();
      });
      await lockWriter;
    }
    async function skipDiskIfNeeded() {
      if (exceedsAvailableSize(writer, getLength(headerInfo.localHeaderArray))) {
        await writer.closeDisk();
      }
    }
  }
  async function createFileEntry(reader, writer, { diskNumberStart, lockFileEntry }, entryInfo, config2, options) {
    const {
      headerInfo,
      dataDescriptorInfo,
      metadataSize
    } = entryInfo;
    const {
      headerArray,
      headerView,
      lastModDate,
      lastAccessDate,
      creationDate,
      rawLastModDate,
      encrypted,
      compressed,
      version: version2,
      compressionMethod,
      rawExtraFieldZip64,
      localExtraFieldZip64Length,
      rawExtraFieldExtendedTimestamp,
      extraFieldExtendedTimestampFlag,
      extraFieldExtendedTimestampTime,
      rawExtraFieldNTFS,
      rawExtraFieldUnix,
      rawCentralExtraFieldUnix,
      rawExtraFieldAES
    } = headerInfo;
    const { dataDescriptorArray } = dataDescriptorInfo;
    const {
      rawFilename,
      password,
      rawPassword,
      level,
      useUnicodeFileNames,
      zip64,
      zip64Enabled,
      zip64UncompressedSize,
      zip64CompressedSize,
      zipCrypto,
      dataDescriptor,
      directory,
      executable,
      versionMadeBy,
      rawComment,
      rawExtraField,
      rawCentralExtraField,
      useWebWorkers,
      onstart,
      onprogress,
      onend,
      signal,
      encryptionStrength,
      extendedTimestamp,
      msDosCompatible,
      internalFileAttributes,
      externalFileAttributes,
      uid,
      gid,
      unixMode,
      symlink,
      setuid,
      setgid,
      sticky,
      unixExternalUpper,
      msdosAttributesRaw,
      msdosAttributes,
      useCompressionStream,
      passThroughCompression,
      passThroughEncryption,
      format,
      codecURI
    } = options;
    const fileEntry = {
      lockFileEntry,
      versionMadeBy,
      zip64,
      zip64Enabled,
      directory: Boolean(directory),
      executable: Boolean(executable),
      filenameUTF8: Boolean(useUnicodeFileNames),
      rawFilename,
      commentUTF8: Boolean(useUnicodeFileNames),
      rawComment,
      rawExtraFieldZip64,
      localExtraFieldZip64Length,
      rawExtraFieldExtendedTimestamp,
      rawExtraFieldNTFS,
      rawExtraFieldUnix,
      rawCentralExtraFieldUnix,
      rawExtraFieldAES,
      rawExtraField,
      rawCentralExtraField,
      extendedTimestamp,
      msDosCompatible,
      internalFileAttributes,
      externalFileAttributes,
      diskNumberStart,
      uid,
      gid,
      unixMode,
      symlink: Boolean(symlink),
      setuid,
      setgid,
      sticky,
      unixExternalUpper,
      msdosAttributesRaw,
      msdosAttributes
    };
    let {
      crc32,
      uncompressedSize
    } = options;
    let compressedSize = 0;
    if (!passThroughCompression) {
      uncompressedSize = 0;
    }
    const { writable } = writer;
    if (reader) {
      const size = reader.size;
      const readable = toCompatibleReadable(createReadable(reader, { size }));
      const workerOptions = {
        options: {
          codecType: CODEC_DEFLATE,
          inputSize: size,
          level,
          rawPassword,
          password,
          encryptionStrength,
          zipCrypto: encrypted && zipCrypto,
          passwordVerification: encrypted && zipCrypto && rawLastModDate >> 8 & MAX_8_BITS,
          computeCrc32: !passThroughCompression,
          compressed: compressed && !passThroughCompression,
          encrypted: encrypted && !passThroughEncryption,
          useWebWorkers,
          useCompressionStream,
          format,
          codecURI,
          compressionMethod
        },
        config: config2,
        streamOptions: { signal, size, onstart, onprogress, onend }
      };
      try {
        const result = await runWorker2({ readable, writable }, workerOptions);
        compressedSize = result.outputSize;
        writer.size += compressedSize;
        throwIfAborted(signal);
        if (!passThroughCompression) {
          uncompressedSize = result.inputSize;
          if (!encrypted || zipCrypto) {
            crc32 = result.crc32;
          }
        }
        if (!zip64CompressedSize && compressedSize >= MAX_32_BITS || !zip64UncompressedSize && uncompressedSize >= MAX_32_BITS) {
          throw new Error(ERR_UNSUPPORTED_FORMAT);
        }
      } catch (error) {
        const { outputSize: failedOutputSize } = workerOptions;
        if (failedOutputSize !== UNDEFINED_VALUE) {
          writer.size += failedOutputSize;
        } else if (isErrorObject(error) && error.outputSize !== UNDEFINED_VALUE) {
          writer.size += error.outputSize;
        }
        throw error;
      }
    }
    setEntryInfo({
      crc32,
      compressedSize,
      uncompressedSize,
      headerInfo,
      dataDescriptorInfo
    }, options);
    if (dataDescriptor) {
      await writeData(writer, dataDescriptorArray);
    }
    Object.assign(fileEntry, {
      uncompressedSize,
      compressedSize,
      lastModDate,
      rawLastModDate,
      creationDate,
      lastAccessDate,
      encrypted: Boolean(encrypted),
      zipCrypto: Boolean(encrypted && zipCrypto),
      size: metadataSize + compressedSize,
      compressionMethod,
      version: version2,
      headerArray,
      headerView,
      signature: crc32,
      crc32: encrypted && !zipCrypto && !passThroughCompression ? UNDEFINED_VALUE : crc32,
      extraFieldExtendedTimestampFlag,
      extraFieldExtendedTimestampTime,
      zip64UncompressedSize,
      zip64CompressedSize
    });
    return fileEntry;
  }
  function getHeaderInfo(options) {
    const {
      rawFilename,
      lastModDate,
      rawLastModDate: rawLastModDateOption,
      lastAccessDate,
      creationDate,
      level,
      zip64,
      zipCrypto,
      useUnicodeFileNames,
      dataDescriptor,
      directory,
      rawExtraField,
      rawLocalExtraField,
      encryptionStrength,
      extendedTimestamp,
      ntfsTimestamp,
      passThroughCompression,
      encrypted,
      zip64UncompressedSize,
      zip64CompressedSize,
      uncompressedSize,
      knownCompressedSize,
      unknownSize,
      crc32
    } = options;
    let { version: version2, compressionMethod } = options;
    const compressedSize = dataDescriptor ? UNDEFINED_VALUE : knownCompressedSize;
    const compressed = !directory && isCompressed(compressionMethod, level);
    let rawLocalExtraFieldZip64;
    const uncompressedFile = passThroughCompression || !compressed;
    const zip64ExtraFieldComplete = zip64 && (options.bufferedWrite || !dataDescriptor || (!zip64UncompressedSize && !zip64CompressedSize || uncompressedFile && !unknownSize));
    const writeLocalExtraFieldZip64 = zip64ExtraFieldComplete || zip64 && dataDescriptor && (zip64UncompressedSize || zip64CompressedSize);
    if (zip64 && (zip64UncompressedSize || zip64CompressedSize)) {
      const length = 4 + 16;
      const extraFieldZip64 = createRecordWriter(length);
      extraFieldZip64.writeUint16(EXTRAFIELD_TYPE_ZIP64);
      extraFieldZip64.writeUint16(length - 4);
      rawLocalExtraFieldZip64 = extraFieldZip64.array;
      if (zip64ExtraFieldComplete) {
        extraFieldZip64.writeUint64(uncompressedSize);
        if (uncompressedFile) {
          const encryptionOverhead = getEncryptionOverhead(encrypted, zipCrypto, encryptionStrength);
          extraFieldZip64.writeUint64(passThroughCompression ? compressedSize === UNDEFINED_VALUE ? 0 : compressedSize : uncompressedSize + encryptionOverhead);
        }
      }
    } else {
      rawLocalExtraFieldZip64 = EMPTY_UINT8_ARRAY;
    }
    let rawExtraFieldAES;
    if (encrypted && !zipCrypto) {
      const extraFieldAES = createRecordWriter(getLength(EXTRAFIELD_DATA_AES) + 2);
      extraFieldAES.writeUint16(EXTRAFIELD_TYPE_AES);
      extraFieldAES.writeBytes(EXTRAFIELD_DATA_AES);
      rawExtraFieldAES = extraFieldAES.array;
      rawExtraFieldAES[8] = encryptionStrength;
    } else {
      rawExtraFieldAES = EMPTY_UINT8_ARRAY;
    }
    let rawExtraFieldNTFS;
    let rawExtraFieldExtendedTimestamp;
    let extraFieldExtendedTimestampFlag;
    let extraFieldExtendedTimestampTime;
    if (extendedTimestamp) {
      const lastModTimeUnix = getTimeUnix(lastModDate);
      const lastModTimeUnixInRange = inUnixTimeRange(lastModTimeUnix);
      if (lastModTimeUnixInRange) {
        const extraFieldTimestampLength = 9 + (lastAccessDate ? 4 : 0) + (creationDate ? 4 : 0);
        const extraFieldTimestamp = createRecordWriter(extraFieldTimestampLength);
        extraFieldExtendedTimestampFlag = 1 + (lastAccessDate ? 2 : 0) + (creationDate ? 4 : 0);
        extraFieldExtendedTimestampTime = lastModTimeUnix;
        extraFieldTimestamp.writeUint16(EXTRAFIELD_TYPE_EXTENDED_TIMESTAMP);
        extraFieldTimestamp.writeUint16(extraFieldTimestampLength - 4);
        extraFieldTimestamp.writeUint8(extraFieldExtendedTimestampFlag);
        extraFieldTimestamp.writeUint32(lastModTimeUnix);
        if (lastAccessDate) {
          extraFieldTimestamp.writeUint32(clampUnixTime(getTimeUnix(lastAccessDate)));
        }
        if (creationDate) {
          extraFieldTimestamp.writeUint32(clampUnixTime(getTimeUnix(creationDate)));
        }
        rawExtraFieldExtendedTimestamp = extraFieldTimestamp.array;
      } else {
        rawExtraFieldExtendedTimestamp = EMPTY_UINT8_ARRAY;
      }
      const writeExtraFieldNTFS = ntfsTimestamp === UNDEFINED_VALUE ? !lastModTimeUnixInRange || Boolean(lastAccessDate || creationDate) : ntfsTimestamp;
      if (writeExtraFieldNTFS) {
        try {
          const extraFieldNTFS = createRecordWriter(36);
          extraFieldNTFS.writeUint16(EXTRAFIELD_TYPE_NTFS);
          extraFieldNTFS.writeUint16(32);
          extraFieldNTFS.skip(4);
          extraFieldNTFS.writeUint16(EXTRAFIELD_TYPE_NTFS_TAG1);
          extraFieldNTFS.writeUint16(24);
          extraFieldNTFS.writeUint64(getTimeNTFS(lastModDate));
          extraFieldNTFS.writeUint64(getTimeNTFS(lastAccessDate));
          extraFieldNTFS.writeUint64(getTimeNTFS(creationDate));
          rawExtraFieldNTFS = extraFieldNTFS.array;
        } catch {
          rawExtraFieldNTFS = EMPTY_UINT8_ARRAY;
        }
      } else {
        rawExtraFieldNTFS = EMPTY_UINT8_ARRAY;
      }
    } else {
      rawExtraFieldNTFS = rawExtraFieldExtendedTimestamp = EMPTY_UINT8_ARRAY;
    }
    let rawExtraFieldUnix;
    let rawCentralExtraFieldUnix;
    try {
      const { uid, gid, unixExtraFieldType } = options;
      if (unixExtraFieldType == INFOZIP_EXTRA_FIELD_TYPE && (uid !== UNDEFINED_VALUE || gid !== UNDEFINED_VALUE)) {
        const uidBytes = packUnixId(uid === UNDEFINED_VALUE ? 0 : uid);
        const gidBytes = packUnixId(gid === UNDEFINED_VALUE ? 0 : gid);
        const payloadLength = 3 + uidBytes.length + gidBytes.length;
        const extraFieldUnix = createRecordWriter(4 + payloadLength);
        extraFieldUnix.writeUint16(EXTRAFIELD_TYPE_INFOZIP);
        extraFieldUnix.writeUint16(payloadLength);
        extraFieldUnix.writeUint8(1);
        extraFieldUnix.writeUint8(uidBytes.length);
        extraFieldUnix.writeBytes(uidBytes);
        extraFieldUnix.writeUint8(gidBytes.length);
        extraFieldUnix.writeBytes(gidBytes);
        rawExtraFieldUnix = rawCentralExtraFieldUnix = extraFieldUnix.array;
      } else if (unixExtraFieldType == UNIX_EXTRA_FIELD_TYPE && (uid !== UNDEFINED_VALUE || gid !== UNDEFINED_VALUE)) {
        const extraFieldUnix = createRecordWriter(8);
        extraFieldUnix.writeUint16(EXTRAFIELD_TYPE_UNIX);
        extraFieldUnix.writeUint16(4);
        extraFieldUnix.writeUint16((uid === UNDEFINED_VALUE ? 0 : uid) & MAX_16_BITS);
        extraFieldUnix.writeUint16((gid === UNDEFINED_VALUE ? 0 : gid) & MAX_16_BITS);
        rawExtraFieldUnix = extraFieldUnix.array;
        const centralExtraFieldUnix = createRecordWriter(4);
        centralExtraFieldUnix.writeUint16(EXTRAFIELD_TYPE_UNIX);
        centralExtraFieldUnix.writeUint16(0);
        rawCentralExtraFieldUnix = centralExtraFieldUnix.array;
      } else {
        rawExtraFieldUnix = rawCentralExtraFieldUnix = EMPTY_UINT8_ARRAY;
      }
    } catch {
      rawExtraFieldUnix = rawCentralExtraFieldUnix = EMPTY_UINT8_ARRAY;
    }
    if (compressionMethod === UNDEFINED_VALUE) {
      compressionMethod = compressed ? COMPRESSION_METHOD_DEFLATE : COMPRESSION_METHOD_STORE;
    }
    if (version2 === UNDEFINED_VALUE) {
      version2 = compressionMethod == COMPRESSION_METHOD_STORE && !directory && !encrypted ? VERSION_STORE : VERSION_DEFLATE;
    }
    let headerCompressionMethod = compressionMethod;
    const { codecVersionNeeded } = options;
    if (compressed && codecVersionNeeded !== UNDEFINED_VALUE) {
      version2 = version2 > codecVersionNeeded ? version2 : codecVersionNeeded;
    }
    if (zip64) {
      version2 = version2 > VERSION_ZIP64 ? version2 : VERSION_ZIP64;
    }
    if (encrypted && !zipCrypto) {
      version2 = version2 > VERSION_AES ? version2 : VERSION_AES;
      if (passThroughCompression && crc32 !== UNDEFINED_VALUE) {
        rawExtraFieldAES[EXTRAFIELD_OFFSET_AES_VENDOR_VERSION] = VENDOR_VERSION_AE_12;
      }
      setUint16(getDataView(rawExtraFieldAES), EXTRAFIELD_OFFSET_AES_COMPRESSION_METHOD, compressionMethod);
      headerCompressionMethod = COMPRESSION_METHOD_AES;
    }
    const levelDeclared = passThroughCompression ? compressionMethod != COMPRESSION_METHOD_STORE : headerCompressionMethod == COMPRESSION_METHOD_DEFLATE;
    const localExtraFieldZip64Length = writeLocalExtraFieldZip64 ? getLength(rawLocalExtraFieldZip64) : 0;
    const extraFieldLength = localExtraFieldZip64Length + getLength(rawExtraFieldAES, rawExtraFieldExtendedTimestamp, rawExtraFieldNTFS, rawExtraFieldUnix, rawExtraField, rawLocalExtraField);
    const maximumUsdzExtraFieldLength = options[OPTION_USDZ] ? EXTRAFIELD_USDZ_MAX_LENGTH : 0;
    if (extraFieldLength + maximumUsdzExtraFieldLength > MAX_16_BITS) {
      throw new Error(ERR_INVALID_EXTRAFIELD_DATA);
    }
    const dosLastModDate = new Date(Math.ceil(Math.floor(lastModDate.getTime() / 1e3) / 2) * 2e3);
    const clampedLastModDate = dosLastModDate < MIN_DATE ? MIN_DATE : dosLastModDate > MAX_DATE ? MAX_DATE : dosLastModDate;
    let storedLastModDate = clampedLastModDate;
    let storedLastAccessDate, storedCreationDate;
    if (getLength(rawExtraFieldNTFS)) {
      storedLastModDate = getDateNTFS2(lastModDate);
      storedLastAccessDate = lastAccessDate && getDateNTFS2(lastAccessDate);
      storedCreationDate = creationDate && getDateNTFS2(creationDate);
    } else if (getLength(rawExtraFieldExtendedTimestamp)) {
      storedLastModDate = getDateUnix(lastModDate);
      storedLastAccessDate = lastAccessDate && getDateUnix(lastAccessDate);
      storedCreationDate = creationDate && getDateUnix(creationDate);
    }
    const {
      headerArray,
      headerView,
      rawLastModDate
    } = getHeaderArrayData({
      version: version2,
      bitFlag: getBitFlag(level, useUnicodeFileNames, dataDescriptor, encrypted, levelDeclared),
      compressionMethod: headerCompressionMethod,
      uncompressedSize,
      compressedSize,
      lastModDate: clampedLastModDate,
      rawLastModDate: rawLastModDateOption,
      rawFilename,
      zip64CompressedSize,
      zip64UncompressedSize,
      extraFieldLength
    });
    if (compressedSize !== UNDEFINED_VALUE && passThroughCompression && crc32 !== UNDEFINED_VALUE) {
      setUint32(headerView, HEADER_OFFSET_SIGNATURE, crc32);
    }
    const localHeader = createRecordWriter(HEADER_SIZE + getLength(rawFilename) + extraFieldLength);
    const localHeaderArray = localHeader.array;
    const localHeaderView = getDataView(localHeaderArray);
    localHeader.writeUint32(LOCAL_FILE_HEADER_SIGNATURE);
    localHeader.writeBytes(headerArray);
    localHeader.writeBytes(rawFilename);
    if (writeLocalExtraFieldZip64) {
      localHeader.writeBytes(rawLocalExtraFieldZip64);
    }
    localHeader.writeBytes(rawExtraFieldAES);
    localHeader.writeBytes(rawExtraFieldExtendedTimestamp);
    localHeader.writeBytes(rawExtraFieldNTFS);
    localHeader.writeBytes(rawExtraFieldUnix);
    localHeader.writeBytes(rawExtraField);
    localHeader.writeBytes(rawLocalExtraField);
    if (dataDescriptor) {
      if (!zip64CompressedSize) {
        setUint32(localHeaderView, HEADER_OFFSET_COMPRESSED_SIZE + LOCAL_HEADER_COMMON_OFFSET, 0);
      }
      if (!zip64UncompressedSize) {
        setUint32(localHeaderView, HEADER_OFFSET_UNCOMPRESSED_SIZE + LOCAL_HEADER_COMMON_OFFSET, 0);
      }
    }
    return {
      localHeaderArray,
      localHeaderView,
      headerArray,
      headerView,
      lastModDate: storedLastModDate,
      lastAccessDate: storedLastAccessDate,
      creationDate: storedCreationDate,
      lastModDateClamped: storedLastModDate === clampedLastModDate && dosLastModDate.getTime() != clampedLastModDate.getTime(),
      rawLastModDate,
      encrypted,
      compressed,
      version: version2,
      compressionMethod,
      extraFieldExtendedTimestampFlag,
      extraFieldExtendedTimestampTime,
      rawExtraFieldZip64: EMPTY_UINT8_ARRAY,
      localExtraFieldZip64Length,
      rawExtraFieldExtendedTimestamp,
      rawExtraFieldNTFS,
      rawExtraFieldUnix,
      rawCentralExtraFieldUnix,
      rawExtraFieldAES,
      extraFieldLength
    };
  }
  function appendExtraFieldUSDZ(entryInfo, zipWriterOffset) {
    const { headerInfo } = entryInfo;
    let { localHeaderArray, extraFieldLength } = headerInfo;
    let extraBytesLength = 64 - (zipWriterOffset + getLength(localHeaderArray)) % 64;
    if (extraBytesLength < 4) {
      extraBytesLength += 64;
    }
    const rawExtraFieldUSDZ = new Uint8Array(extraBytesLength);
    const extraFieldUSDZView = getDataView(rawExtraFieldUSDZ);
    setUint16(extraFieldUSDZView, 0, EXTRAFIELD_TYPE_USDZ);
    setUint16(extraFieldUSDZView, 2, extraBytesLength - 4);
    const previousLocalHeaderArray = localHeaderArray;
    headerInfo.localHeaderArray = localHeaderArray = new Uint8Array(getLength(previousLocalHeaderArray) + extraBytesLength);
    arraySet(localHeaderArray, previousLocalHeaderArray);
    arraySet(localHeaderArray, rawExtraFieldUSDZ, getLength(previousLocalHeaderArray));
    const localHeaderArrayView = getDataView(localHeaderArray);
    setUint16(localHeaderArrayView, 28, extraFieldLength + extraBytesLength);
    headerInfo.localHeaderView = localHeaderArrayView;
    entryInfo.metadataSize += extraBytesLength;
  }
  function packUnixId(id) {
    const dataArray = new Uint8Array(4);
    const dataView = getDataView(dataArray);
    dataView.setUint32(0, id, true);
    let length = 4;
    while (length > 1 && dataArray[length - 1] === 0) {
      length--;
    }
    return dataArray.subarray(0, length);
  }
  function encodeMsdosAttributes({ readOnly, hidden, system, directory, archive }) {
    return (readOnly ? FILE_ATTR_MSDOS_READONLY_MASK : 0) | (hidden ? FILE_ATTR_MSDOS_HIDDEN_MASK : 0) | (system ? FILE_ATTR_MSDOS_SYSTEM_MASK : 0) | (directory ? FILE_ATTR_MSDOS_DIR_MASK : 0) | (archive ? FILE_ATTR_MSDOS_ARCHIVE_MASK : 0);
  }
  function decodeMsdosAttributes(msdosAttributesRaw) {
    return {
      readOnly: Boolean(msdosAttributesRaw & FILE_ATTR_MSDOS_READONLY_MASK),
      hidden: Boolean(msdosAttributesRaw & FILE_ATTR_MSDOS_HIDDEN_MASK),
      system: Boolean(msdosAttributesRaw & FILE_ATTR_MSDOS_SYSTEM_MASK),
      directory: Boolean(msdosAttributesRaw & FILE_ATTR_MSDOS_DIR_MASK),
      archive: Boolean(msdosAttributesRaw & FILE_ATTR_MSDOS_ARCHIVE_MASK)
    };
  }
  function getDataDescriptorInfo({
    zip64,
    dataDescriptor,
    dataDescriptorSignature
  }) {
    let dataDescriptorArray = EMPTY_UINT8_ARRAY;
    let dataDescriptorView, dataDescriptorOffset = 0;
    let dataDescriptorLength = zip64 ? DATA_DESCRIPTOR_RECORD_ZIP_64_LENGTH : DATA_DESCRIPTOR_RECORD_LENGTH;
    if (dataDescriptorSignature) {
      dataDescriptorLength += DATA_DESCRIPTOR_RECORD_SIGNATURE_LENGTH;
    }
    if (dataDescriptor) {
      dataDescriptorArray = new Uint8Array(dataDescriptorLength);
      dataDescriptorView = getDataView(dataDescriptorArray);
      if (dataDescriptorSignature) {
        dataDescriptorOffset = DATA_DESCRIPTOR_RECORD_SIGNATURE_LENGTH;
        setUint32(dataDescriptorView, 0, DATA_DESCRIPTOR_RECORD_SIGNATURE);
      }
    }
    return {
      dataDescriptorArray,
      dataDescriptorView,
      dataDescriptorOffset
    };
  }
  function setEntryInfo({
    crc32,
    compressedSize,
    uncompressedSize,
    headerInfo,
    dataDescriptorInfo
  }, {
    zip64,
    zipCrypto,
    passThroughCompression,
    dataDescriptor
  }) {
    const {
      headerView,
      encrypted
    } = headerInfo;
    const {
      dataDescriptorView,
      dataDescriptorOffset
    } = dataDescriptorInfo;
    if ((!encrypted || zipCrypto || passThroughCompression) && crc32 !== UNDEFINED_VALUE) {
      setUint32(headerView, HEADER_OFFSET_SIGNATURE, crc32);
      if (dataDescriptor) {
        setUint32(dataDescriptorView, dataDescriptorOffset, crc32);
      }
    }
    if (zip64) {
      if (dataDescriptor) {
        setBigUint64(dataDescriptorView, dataDescriptorOffset + 4, BigInt(compressedSize));
        setBigUint64(dataDescriptorView, dataDescriptorOffset + 12, BigInt(uncompressedSize));
      }
    } else {
      setUint32(headerView, HEADER_OFFSET_COMPRESSED_SIZE, compressedSize);
      setUint32(headerView, HEADER_OFFSET_UNCOMPRESSED_SIZE, uncompressedSize);
      if (dataDescriptor) {
        setUint32(dataDescriptorView, dataDescriptorOffset + 4, compressedSize);
        setUint32(dataDescriptorView, dataDescriptorOffset + 8, uncompressedSize);
      }
    }
  }
  function updateLocalHeader({
    rawFilename,
    encrypted,
    zip64,
    localExtraFieldZip64Length,
    crc32,
    compressedSize,
    uncompressedSize,
    zip64UncompressedSize,
    zip64CompressedSize
  }, localHeaderView, { dataDescriptor, passThroughCompression }) {
    if (!dataDescriptor) {
      if (!encrypted || passThroughCompression && crc32 !== UNDEFINED_VALUE) {
        setUint32(localHeaderView, HEADER_OFFSET_SIGNATURE + LOCAL_HEADER_COMMON_OFFSET, crc32);
      }
      if (!zip64CompressedSize) {
        setUint32(localHeaderView, HEADER_OFFSET_COMPRESSED_SIZE + LOCAL_HEADER_COMMON_OFFSET, compressedSize);
      }
      if (!zip64UncompressedSize) {
        setUint32(localHeaderView, HEADER_OFFSET_UNCOMPRESSED_SIZE + LOCAL_HEADER_COMMON_OFFSET, uncompressedSize);
      }
    }
    if (zip64 && localExtraFieldZip64Length) {
      const localHeaderOffset = HEADER_SIZE + getLength(rawFilename) + 4;
      setBigUint64(localHeaderView, localHeaderOffset, BigInt(uncompressedSize));
      setBigUint64(localHeaderView, localHeaderOffset + 8, BigInt(compressedSize));
    }
  }
  async function closeFile(zipWriter, comment, options) {
    const { directoryDataLength, zip64Entries } = createDirectoryRecords(zipWriter.fileEntries);
    const { directoryStart, directoryEnd, directoryArray } = await writeDirectoryRecords(zipWriter, directoryDataLength, options);
    const signatureLength = await writeDigitalSignatureRecord(zipWriter, directoryArray, options);
    await writeEndOfDirectoryRecord(zipWriter, comment, options, { directoryStart, directoryEnd, directoryDataLength, signatureLength, zip64Entries });
  }
  function createDirectoryRecords(files2) {
    let directoryDataLength = 0;
    let zip64Entries = false;
    for (const [, fileEntry] of files2) {
      const {
        rawFilename,
        rawExtraFieldAES,
        rawComment,
        rawExtraFieldNTFS,
        rawCentralExtraFieldUnix,
        rawExtraField,
        rawCentralExtraField,
        extraFieldExtendedTimestampFlag,
        extraFieldExtendedTimestampTime,
        zip64Enabled,
        uncompressedSize,
        compressedSize
      } = fileEntry;
      let { zip64UncompressedSize, zip64CompressedSize } = fileEntry;
      if (!zip64Enabled) {
        if (zip64UncompressedSize && uncompressedSize < MAX_32_BITS) {
          zip64UncompressedSize = fileEntry.zip64UncompressedSize = false;
        }
        if (zip64CompressedSize && compressedSize < MAX_32_BITS) {
          zip64CompressedSize = fileEntry.zip64CompressedSize = false;
        }
      }
      zip64Entries = zip64Entries || zip64UncompressedSize || zip64CompressedSize;
      const zip64Offset = fileEntry.offset >= MAX_32_BITS;
      const zip64DiskNumberStart = fileEntry.diskNumberStart >= MAX_16_BITS;
      let rawExtraFieldZip64;
      if (zip64Offset || zip64DiskNumberStart || zip64UncompressedSize || zip64CompressedSize) {
        const length = 4 + (zip64UncompressedSize ? 8 : 0) + (zip64CompressedSize ? 8 : 0) + (zip64Offset ? 8 : 0) + (zip64DiskNumberStart ? 4 : 0);
        const extraFieldZip64 = createRecordWriter(length);
        extraFieldZip64.writeUint16(EXTRAFIELD_TYPE_ZIP64);
        extraFieldZip64.writeUint16(length - 4);
        if (zip64UncompressedSize) {
          extraFieldZip64.writeUint64(uncompressedSize);
        }
        if (zip64CompressedSize) {
          extraFieldZip64.writeUint64(compressedSize);
        }
        if (zip64Offset) {
          extraFieldZip64.writeUint64(fileEntry.offset);
        }
        if (zip64DiskNumberStart) {
          extraFieldZip64.writeUint32(fileEntry.diskNumberStart);
        }
        rawExtraFieldZip64 = extraFieldZip64.array;
      } else {
        rawExtraFieldZip64 = EMPTY_UINT8_ARRAY;
      }
      fileEntry.rawExtraFieldZip64 = rawExtraFieldZip64;
      fileEntry.zip64Offset = zip64Offset;
      fileEntry.zip64DiskNumberStart = zip64DiskNumberStart;
      let rawExtraFieldTimestamp;
      if (extraFieldExtendedTimestampTime === UNDEFINED_VALUE) {
        rawExtraFieldTimestamp = EMPTY_UINT8_ARRAY;
      } else {
        const extraFieldTimestamp = createRecordWriter(9);
        extraFieldTimestamp.writeUint16(EXTRAFIELD_TYPE_EXTENDED_TIMESTAMP);
        extraFieldTimestamp.writeUint16(5);
        extraFieldTimestamp.writeUint8(extraFieldExtendedTimestampFlag);
        extraFieldTimestamp.writeUint32(extraFieldExtendedTimestampTime);
        rawExtraFieldTimestamp = extraFieldTimestamp.array;
      }
      fileEntry.rawExtraFieldExtendedTimestamp = rawExtraFieldTimestamp;
      const extraFieldLength = getLength(
        rawExtraFieldZip64,
        rawExtraFieldAES,
        rawExtraFieldNTFS,
        rawCentralExtraFieldUnix,
        rawExtraFieldTimestamp,
        rawExtraField,
        rawCentralExtraField
      );
      if (extraFieldLength > MAX_16_BITS) {
        throw new Error(ERR_INVALID_EXTRAFIELD_DATA);
      }
      directoryDataLength += CENTRAL_FILE_HEADER_LENGTH + getLength(rawFilename, rawComment) + extraFieldLength;
    }
    return { directoryDataLength, zip64Entries };
  }
  async function writeDirectoryRecords(zipWriter, directoryDataLength, options) {
    const { fileEntries, writer } = zipWriter;
    const directoryArray = new Uint8Array(directoryDataLength);
    await initStream(writer);
    let offset = 0;
    let directoryDiskOffset = 0;
    let directoryStartDiskNumber = getDiskNumber(writer);
    let directoryStartDiskOffset = getDiskOffset2(writer);
    let directoryEndDiskEntriesLength = 0;
    for (const [indexFileEntry, fileEntry] of Array.from(fileEntries.values()).entries()) {
      const {
        offset: fileEntryOffset,
        rawFilename,
        rawExtraFieldZip64,
        rawExtraFieldAES,
        rawExtraFieldExtendedTimestamp,
        rawExtraFieldNTFS,
        rawCentralExtraFieldUnix,
        rawExtraField,
        rawCentralExtraField,
        rawComment,
        versionMadeBy,
        headerArray,
        headerView,
        zip64UncompressedSize,
        zip64CompressedSize,
        zip64DiskNumberStart,
        zip64Offset,
        internalFileAttributes,
        externalFileAttributes,
        diskNumberStart,
        uncompressedSize,
        compressedSize
      } = fileEntry;
      const extraFieldLength = getLength(rawExtraFieldZip64, rawExtraFieldAES, rawExtraFieldExtendedTimestamp, rawExtraFieldNTFS, rawCentralExtraFieldUnix, rawExtraField, rawCentralExtraField);
      const directoryRecordLength = CENTRAL_FILE_HEADER_LENGTH + getLength(rawFilename, rawComment) + extraFieldLength;
      if (exceedsAvailableSize(writer, offset + directoryRecordLength - directoryDiskOffset)) {
        await writeData(writer, directoryArray.slice(directoryDiskOffset, offset));
        directoryDiskOffset = offset;
        directoryEndDiskEntriesLength = 0;
        await writer.closeDisk();
      }
      if (indexFileEntry == 0) {
        directoryStartDiskNumber = getDiskNumber(writer);
        directoryStartDiskOffset = getDiskOffset2(writer);
      }
      if (!zip64UncompressedSize) {
        setUint32(headerView, HEADER_OFFSET_UNCOMPRESSED_SIZE, uncompressedSize);
      }
      if (!zip64CompressedSize) {
        setUint32(headerView, HEADER_OFFSET_COMPRESSED_SIZE, compressedSize);
      }
      if ((zip64Offset || zip64DiskNumberStart) && fileEntry.version < VERSION_ZIP64) {
        setUint16(headerView, HEADER_OFFSET_VERSION, VERSION_ZIP64);
      }
      const directoryRecord = createRecordWriter(directoryRecordLength);
      directoryRecord.writeUint32(CENTRAL_FILE_HEADER_SIGNATURE);
      directoryRecord.writeUint16(versionMadeBy);
      directoryRecord.writeBytes(headerArray.subarray(0, HEADER_SIZE - 4 - 2));
      directoryRecord.writeUint16(extraFieldLength);
      directoryRecord.writeUint16(getLength(rawComment));
      directoryRecord.writeUint16(zip64DiskNumberStart ? MAX_16_BITS : diskNumberStart);
      directoryRecord.writeUint16(internalFileAttributes);
      directoryRecord.writeUint32(externalFileAttributes);
      directoryRecord.writeUint32(zip64Offset ? MAX_32_BITS : fileEntryOffset);
      directoryRecord.writeBytes(rawFilename);
      directoryRecord.writeBytes(rawExtraFieldZip64);
      directoryRecord.writeBytes(rawExtraFieldAES);
      directoryRecord.writeBytes(rawExtraFieldExtendedTimestamp);
      directoryRecord.writeBytes(rawExtraFieldNTFS);
      directoryRecord.writeBytes(rawCentralExtraFieldUnix);
      directoryRecord.writeBytes(rawExtraField);
      directoryRecord.writeBytes(rawCentralExtraField);
      directoryRecord.writeBytes(rawComment);
      arraySet(directoryArray, directoryRecord.array, offset);
      offset += directoryRecordLength;
      directoryEndDiskEntriesLength++;
      if (options.onprogress) {
        try {
          await options.onprogress(indexFileEntry + 1, fileEntries.size, new Entry(fileEntry));
        } catch {
        }
      }
    }
    await writeData(writer, directoryDiskOffset ? directoryArray.slice(directoryDiskOffset) : directoryArray);
    return {
      directoryStart: { diskNumber: directoryStartDiskNumber, diskOffset: directoryStartDiskOffset },
      directoryEnd: { diskNumber: getDiskNumber(writer), entriesLength: directoryEndDiskEntriesLength },
      directoryArray
    };
  }
  async function writeDigitalSignatureRecord(zipWriter, directoryArray, options) {
    const signCentralDirectory = getFunctionOptionValue2(zipWriter, options, OPTION_SIGN_CENTRAL_DIRECTORY);
    if (signCentralDirectory) {
      const signatureData = await signCentralDirectory(directoryArray);
      const signatureDataLength = getLength(signatureData);
      if (signatureDataLength > MAX_16_BITS) {
        throw new Error(ERR_INVALID_SIGNATURE_DATA);
      }
      const signatureRecord = createRecordWriter(6 + signatureDataLength);
      signatureRecord.writeUint32(DIGITAL_SIGNATURE_RECORD_SIGNATURE);
      signatureRecord.writeUint16(signatureDataLength);
      signatureRecord.writeBytes(signatureData);
      const { writer } = zipWriter;
      if (exceedsAvailableSize(writer, getLength(signatureRecord.array))) {
        await writer.closeDisk();
      }
      await writeData(writer, signatureRecord.array);
      return 6 + signatureDataLength;
    }
    return 0;
  }
  async function writeEndOfDirectoryRecord(zipWriter, comment, options, cdInfo) {
    const { writer } = zipWriter;
    const { directoryStart, directoryEnd, signatureLength, zip64Entries } = cdInfo;
    let { directoryDataLength } = cdInfo;
    let fileEntriesLength = zipWriter.fileEntries.size;
    let diskNumber = directoryStart.diskNumber;
    let directoryOffset = getSegmentOffset(zipWriter, directoryStart);
    const commentLength = getLength(comment);
    if (commentLength > MAX_16_BITS) {
      throw new Error(ERR_INVALID_COMMENT);
    }
    let zip64 = getOptionValue2(zipWriter, options, PROPERTY_NAME_ZIP64);
    let lastDiskNumber = getDiskNumber(writer);
    if (exceedsAvailableSize(writer, (zip64 ? ZIP64_END_OF_CENTRAL_DIR_TOTAL_LENGTH : END_OF_CENTRAL_DIR_LENGTH) + commentLength)) {
      lastDiskNumber++;
    }
    if (directoryOffset >= MAX_32_BITS || directoryDataLength >= MAX_32_BITS || fileEntriesLength >= MAX_16_BITS || lastDiskNumber >= MAX_16_BITS) {
      if (zip64 === false) {
        throw new Error(ERR_UNSUPPORTED_FORMAT);
      } else {
        zip64 = true;
      }
    } else if (zip64 === UNDEFINED_VALUE && zip64Entries) {
      zip64 = true;
    }
    const endOfdirectoryRecord = createRecordWriter(zip64 ? ZIP64_END_OF_CENTRAL_DIR_TOTAL_LENGTH : END_OF_CENTRAL_DIR_LENGTH);
    if (exceedsAvailableSize(writer, getLength(endOfdirectoryRecord.array) + commentLength)) {
      await writer.closeDisk();
    }
    lastDiskNumber = getDiskNumber(writer);
    let diskFileEntriesLength = lastDiskNumber == directoryEnd.diskNumber ? directoryEnd.entriesLength : 0;
    if (zip64) {
      endOfdirectoryRecord.writeUint32(ZIP64_END_OF_CENTRAL_DIR_SIGNATURE);
      endOfdirectoryRecord.writeUint64(44);
      endOfdirectoryRecord.writeUint16(45);
      endOfdirectoryRecord.writeUint16(45);
      endOfdirectoryRecord.writeUint32(lastDiskNumber);
      endOfdirectoryRecord.writeUint32(diskNumber);
      endOfdirectoryRecord.writeUint64(diskFileEntriesLength);
      endOfdirectoryRecord.writeUint64(fileEntriesLength);
      endOfdirectoryRecord.writeUint64(directoryDataLength);
      endOfdirectoryRecord.writeUint64(directoryOffset);
      endOfdirectoryRecord.writeUint32(ZIP64_END_OF_CENTRAL_DIR_LOCATOR_SIGNATURE);
      endOfdirectoryRecord.writeUint32(lastDiskNumber);
      endOfdirectoryRecord.writeUint64(BigInt(getSegmentOffset(zipWriter, writer)) + BigInt(directoryDataLength) + BigInt(signatureLength));
      endOfdirectoryRecord.writeUint32(lastDiskNumber + 1);
      const supportZip64SplitFile = getOptionValue2(zipWriter, options, OPTION_SUPPORT_ZIP64_SPLIT_FILE, true);
      if (supportZip64SplitFile) {
        lastDiskNumber = MAX_16_BITS;
        diskNumber = MAX_16_BITS;
      }
      diskFileEntriesLength = MAX_16_BITS;
      fileEntriesLength = MAX_16_BITS;
      directoryOffset = MAX_32_BITS;
      directoryDataLength = MAX_32_BITS;
    }
    endOfdirectoryRecord.writeUint32(END_OF_CENTRAL_DIR_SIGNATURE);
    endOfdirectoryRecord.writeUint16(lastDiskNumber);
    endOfdirectoryRecord.writeUint16(diskNumber);
    endOfdirectoryRecord.writeUint16(diskFileEntriesLength);
    endOfdirectoryRecord.writeUint16(fileEntriesLength);
    endOfdirectoryRecord.writeUint32(directoryDataLength);
    endOfdirectoryRecord.writeUint32(directoryOffset);
    endOfdirectoryRecord.writeUint16(commentLength);
    await writeData(writer, endOfdirectoryRecord.array);
    if (commentLength) {
      await writeData(writer, comment);
    }
  }
  function createRecordWriter(length) {
    const array = new Uint8Array(length);
    const view = getDataView(array);
    let offset = 0;
    return {
      array,
      writeUint8: (value) => {
        setUint8(view, offset, value);
        offset += 1;
      },
      writeUint16: (value) => {
        setUint16(view, offset, value);
        offset += 2;
      },
      writeUint32: (value) => {
        setUint32(view, offset, value);
        offset += 4;
      },
      writeUint64: (value) => {
        setBigUint64(view, offset, BigInt(value));
        offset += 8;
      },
      writeBytes: (value) => {
        arraySet(array, value, offset);
        offset += getLength(value);
      },
      skip: (count) => offset += count
    };
  }
  function getDiskNumber(writer) {
    const { diskNumber = 0 } = writer;
    return diskNumber;
  }
  function getDiskOffset2(writer) {
    const { diskOffset = 0 } = writer;
    return diskOffset;
  }
  function exceedsAvailableSize(writer, length) {
    const { availableSize = INFINITY_VALUE } = writer;
    return length > availableSize;
  }
  function getSegmentOffset(zipWriter, { diskNumber = 0, diskOffset = 0 }) {
    return zipWriter.offset - diskOffset - (diskNumber ? zipWriter.initialOffset : 0);
  }
  async function startsWithSplitZipSignature2(reader) {
    const signatureArray = await readUint8Array(reader, 0, SPLIT_ZIP_FILE_SIGNATURE_LENGTH);
    return getUint322(getDataView(signatureArray), 0) == SPLIT_ZIP_FILE_SIGNATURE;
  }
  function removeExtraFieldZip64(rawExtraField) {
    const rawExtraFieldView = getDataView(rawExtraField);
    let offsetExtraField = 0;
    while (offsetExtraField + 4 <= getLength(rawExtraField)) {
      const size = 4 + getUint162(rawExtraFieldView, offsetExtraField + 2);
      if (getUint162(rawExtraFieldView, offsetExtraField) == EXTRAFIELD_TYPE_ZIP64) {
        return removeExtraFieldZip64(concat(
          rawExtraField.subarray(0, offsetExtraField),
          rawExtraField.subarray(Math.min(offsetExtraField + size, getLength(rawExtraField)))
        ));
      }
      offsetExtraField += size;
    }
    return rawExtraField;
  }
  async function copyZipData(zipWriter, reader, entries, keptEntries, directoryOffset, compact, getEntryDataDescriptorLength2) {
    const { writer } = zipWriter;
    const entryPositions = /* @__PURE__ */ new Map();
    if (writer.closeDisk || compact) {
      const sortedEntries = Array.from(entries).sort((firstEntry, secondEntry) => getSourceOffset(reader, firstEntry) - getSourceOffset(reader, secondEntry));
      const regionEnds = getRegionEnds(reader, sortedEntries, directoryOffset);
      const keptEntrySet = new Set(keptEntries);
      const localHeaderLengths = /* @__PURE__ */ new Map();
      for (let indexEntry = 0; indexEntry < sortedEntries.length; indexEntry++) {
        const entry = sortedEntries[indexEntry];
        if (keptEntrySet.has(entry)) {
          const sourceOffset = getSourceOffset(reader, entry);
          const localHeaderLength = await getLocalHeaderLength(reader, sourceOffset);
          if (localHeaderLength === UNDEFINED_VALUE) {
            throw new Error(ERR_LOCAL_FILE_HEADER_NOT_FOUND);
          }
          let entryEnd = sourceOffset + localHeaderLength + entry.compressedSize;
          if (entry.bitFlag.dataDescriptor) {
            const dataDescriptorLength = await getEntryDataDescriptorLength2(reader, entryEnd, entry);
            entryEnd = dataDescriptorLength === UNDEFINED_VALUE ? Math.max(entryEnd, regionEnds[indexEntry]) : entryEnd + dataDescriptorLength;
          }
          if (entryEnd > regionEnds[indexEntry]) {
            throw new Error(ERR_OVERLAPPING_ENTRY);
          }
          regionEnds[indexEntry] = entryEnd;
          localHeaderLengths.set(entry, localHeaderLength);
        }
      }
      let copiedOffset = 0;
      let lastPosition;
      for (let indexEntry = 0; indexEntry < sortedEntries.length; indexEntry++) {
        const entry = sortedEntries[indexEntry];
        if (keptEntrySet.has(entry)) {
          const sourceOffset = getSourceOffset(reader, entry);
          if (sourceOffset < copiedOffset) {
            entryPositions.set(entry, lastPosition);
          } else {
            if (!compact) {
              await copyData(zipWriter, reader, copiedOffset, sourceOffset - copiedOffset);
            }
            if (writer.closeDisk && exceedsAvailableSize(writer, localHeaderLengths.get(entry))) {
              await writer.closeDisk();
            }
            lastPosition = {
              offset: getSegmentOffset(zipWriter, writer),
              diskNumberStart: getDiskNumber(writer)
            };
            entryPositions.set(entry, lastPosition);
            await copyData(zipWriter, reader, sourceOffset, regionEnds[indexEntry] - sourceOffset);
            copiedOffset = regionEnds[indexEntry];
          }
        }
      }
      if (!compact) {
        await copyData(zipWriter, reader, copiedOffset, directoryOffset - copiedOffset);
      }
    } else {
      const baseOffset = zipWriter.offset;
      await copyData(zipWriter, reader, 0, directoryOffset);
      entries.forEach((entry) => entryPositions.set(entry, {
        offset: baseOffset + getSourceOffset(reader, entry),
        diskNumberStart: 0
      }));
    }
    return entryPositions;
  }
  function getRegionEnds(reader, sortedEntries, directoryOffset) {
    const regionEnds = new Array(sortedEntries.length);
    let regionEnd = directoryOffset;
    for (let indexEntry = sortedEntries.length - 1; indexEntry >= 0; indexEntry--) {
      const sourceOffset = getSourceOffset(reader, sortedEntries[indexEntry]);
      const nextEntry = sortedEntries[indexEntry + 1];
      if (nextEntry && getSourceOffset(reader, nextEntry) > sourceOffset) {
        regionEnd = Math.min(getSourceOffset(reader, nextEntry), directoryOffset);
      }
      regionEnds[indexEntry] = regionEnd;
    }
    return regionEnds;
  }
  async function copyData(zipWriter, reader, offset, size) {
    if (size > 0) {
      const { writer } = zipWriter;
      let copiedLength = 0;
      try {
        await flushBufferedData(createReadable(reader, { offset, size }), writer, UNDEFINED_VALUE, (chunkLength) => copiedLength += chunkLength);
      } catch (error) {
        if (copiedLength) {
          zipWriter.hasCorruptedEntries = true;
          try {
            error.corruptedEntry = true;
          } catch {
          }
        }
        throw error;
      } finally {
        writer.size += copiedLength;
        zipWriter.offset += copiedLength;
      }
    }
  }
  async function getLocalHeaderLength(reader, offset) {
    const headerArray = offset >= 0 && offset + HEADER_SIZE <= reader.size ? await readUint8Array(reader, offset, HEADER_SIZE) : EMPTY_UINT8_ARRAY;
    if (getLength(headerArray) < HEADER_SIZE) {
      return UNDEFINED_VALUE;
    }
    const headerView = getDataView(headerArray);
    if (getUint322(headerView, 0) != LOCAL_FILE_HEADER_SIGNATURE) {
      return UNDEFINED_VALUE;
    }
    return HEADER_SIZE + getUint162(headerView, HEADER_OFFSET_FILENAME_LENGTH + LOCAL_HEADER_COMMON_OFFSET) + getUint162(headerView, HEADER_OFFSET_EXTRAFIELD_LENGTH + LOCAL_HEADER_COMMON_OFFSET);
  }
  function getSourceOffset(reader, { offset, diskNumberStart }) {
    return offset + (reader.getDiskOffset ? reader.getDiskOffset(diskNumberStart) : 0);
  }
  function getSplitZipSignatureArray() {
    const signatureArray = new Uint8Array(SPLIT_ZIP_FILE_SIGNATURE_LENGTH);
    setUint32(getDataView(signatureArray), 0, SPLIT_ZIP_FILE_SIGNATURE);
    return signatureArray;
  }
  async function writeSplitZipSignature(zipWriter, writer) {
    delete zipWriter.addSplitZipSignature;
    await writeData(writer, getSplitZipSignatureArray());
    zipWriter.offset += SPLIT_ZIP_FILE_SIGNATURE_LENGTH;
  }
  async function writeData(writer, array) {
    const { writable } = writer;
    const streamWriter = writable.getWriter();
    try {
      await streamWriter.ready;
      writer.size += getLength(array);
      await streamWriter.write(array);
    } finally {
      streamWriter.releaseLock();
    }
  }
  async function flushBufferedData(readable, writer, signal, onChunkWritten) {
    const streamWriter = writer.writable.getWriter();
    try {
      await readable.pipeTo(new WritableStream({
        async write(chunk) {
          await streamWriter.ready;
          await streamWriter.write(chunk);
          onChunkWritten(getLength(chunk));
        }
      }), { preventClose: true, preventAbort: true, signal });
    } finally {
      streamWriter.releaseLock();
    }
  }
  function getTimeNTFS(date) {
    if (!date) {
      return UNSET_NTFS_TIME;
    }
    const timeNTFS = (BigInt(date.getTime()) + BigInt(116444736e5)) * BigInt(1e4);
    return timeNTFS < MIN_NTFS_TIME ? MIN_NTFS_TIME : timeNTFS > MAX_NTFS_TIME ? MAX_NTFS_TIME : timeNTFS;
  }
  function getDateNTFS2(date) {
    return new Date(Number(getTimeNTFS(date) / BigInt(1e4) - BigInt(116444736e5)));
  }
  function getTimeUnix(date) {
    return Math.floor(date.getTime() / 1e3);
  }
  function getDateUnix(date) {
    return new Date(clampUnixTime(getTimeUnix(date)) * 1e3);
  }
  function inUnixTimeRange(timeUnix) {
    return timeUnix >= MIN_UNIX_TIME && timeUnix <= MAX_UNIX_TIME;
  }
  function clampUnixTime(timeUnix) {
    return Math.min(MAX_UNIX_TIME, Math.max(MIN_UNIX_TIME, timeUnix));
  }
  function getOptionValue2(zipWriter, options, name, defaultValue) {
    const result = options[name] === UNDEFINED_VALUE ? zipWriter.options[name] : options[name];
    return result === UNDEFINED_VALUE ? defaultValue : result;
  }
  function getDateOptionValue(zipWriter, options, name, defaultValue) {
    const date = getOptionValue2(zipWriter, options, name, defaultValue);
    if (date === null) {
      return defaultValue;
    }
    if (date !== UNDEFINED_VALUE && (typeof date.getTime != FUNCTION_TYPE || Number.isNaN(date.getTime()))) {
      throw new Error(ERR_INVALID_DATE);
    }
    return date;
  }
  function getFunctionOptionValue2(zipWriter, options, name) {
    return checkFunctionOption(getOptionValue2(zipWriter, options, name));
  }
  function getNumberOptionValue(zipWriter, options, name, defaultValue) {
    return toNumber(getOptionValue2(zipWriter, options, name, defaultValue));
  }
  function getMaximumCompressedSize(uncompressedSize) {
    return uncompressedSize + 5 * (Math.floor(uncompressedSize / 16383) + 1);
  }
  function isCompressed(compressionMethod, level) {
    return compressionMethod === UNDEFINED_VALUE ? level === UNDEFINED_VALUE || level > 0 : compressionMethod !== COMPRESSION_METHOD_STORE;
  }
  function getUint162(view, offset) {
    return view.getUint16(offset, true);
  }
  function getUint322(view, offset) {
    return view.getUint32(offset, true);
  }
  function setUint8(view, offset, value) {
    view.setUint8(offset, value);
  }
  function setUint16(view, offset, value) {
    view.setUint16(offset, value, true);
  }
  function setUint32(view, offset, value) {
    view.setUint32(offset, value, true);
  }
  function setBigUint64(view, offset, value) {
    view.setBigUint64(offset, value, true);
  }
  function arraySet(array, typedArray, offset) {
    array.set(typedArray, offset);
  }
  function getLength(...arrayLikes) {
    let result = 0;
    arrayLikes.forEach((arrayLike) => arrayLike && (result += arrayLike.length));
    return result;
  }
  function getHeaderArrayData({
    version: version2,
    bitFlag,
    compressionMethod,
    uncompressedSize,
    compressedSize,
    lastModDate,
    rawLastModDate,
    rawFilename,
    zip64CompressedSize,
    zip64UncompressedSize,
    extraFieldLength
  }) {
    const headerRecord = createRecordWriter(HEADER_SIZE - 4);
    const headerArray = headerRecord.array;
    const headerView = getDataView(headerArray);
    headerRecord.writeUint16(version2);
    headerRecord.writeUint16(bitFlag);
    headerRecord.writeUint16(compressionMethod);
    if (rawLastModDate === UNDEFINED_VALUE) {
      const dateArray = new Uint32Array(1);
      const dateView = getDataView(dateArray);
      setUint16(dateView, 0, (lastModDate.getHours() << 6 | lastModDate.getMinutes()) << 5 | lastModDate.getSeconds() / 2);
      setUint16(dateView, 2, (lastModDate.getFullYear() - 1980 << 4 | lastModDate.getMonth() + 1) << 5 | lastModDate.getDate());
      rawLastModDate = dateArray[0];
    }
    headerRecord.writeUint32(rawLastModDate);
    headerRecord.skip(4);
    if (zip64CompressedSize || compressedSize !== UNDEFINED_VALUE) {
      headerRecord.writeUint32(zip64CompressedSize ? MAX_32_BITS : compressedSize);
    } else {
      headerRecord.skip(4);
    }
    if (zip64UncompressedSize || uncompressedSize !== UNDEFINED_VALUE) {
      headerRecord.writeUint32(zip64UncompressedSize ? MAX_32_BITS : uncompressedSize);
    } else {
      headerRecord.skip(4);
    }
    headerRecord.writeUint16(getLength(rawFilename));
    headerRecord.writeUint16(extraFieldLength);
    return {
      headerArray,
      headerView,
      rawLastModDate
    };
  }
  function isPrintableASCIIText(rawText) {
    return rawText.every((characterCode) => characterCode >= MIN_PRINTABLE_ASCII_CHARACTER_CODE && characterCode <= MAX_PRINTABLE_ASCII_CHARACTER_CODE);
  }
  function getBitFlag(level, useUnicodeFileNames, dataDescriptor, encrypted, levelDeclared) {
    let bitFlag = 0;
    if (useUnicodeFileNames) {
      bitFlag = bitFlag | BITFLAG_LANG_ENCODING_FLAG;
    }
    if (dataDescriptor) {
      bitFlag = bitFlag | BITFLAG_DATA_DESCRIPTOR;
    }
    if (levelDeclared) {
      if (level >= 0 && level <= 3) {
        bitFlag = bitFlag | BITFLAG_LEVEL_SUPER_FAST_MASK;
      }
      if (level > 3 && level <= 5) {
        bitFlag = bitFlag | BITFLAG_LEVEL_FAST_MASK;
      }
      if (level == 9) {
        bitFlag = bitFlag | BITFLAG_LEVEL_MAX_MASK;
      }
    }
    if (encrypted) {
      bitFlag = bitFlag | BITFLAG_ENCRYPTED;
    }
    return bitFlag;
  }

  // node_modules/@zip.js/zip.js/lib/zip-core-base.js
  init_io();
  init_options();

  // node_modules/@zip.js/zip.js/lib/core/util/default-mime-type.js
  init_define_AOS_BUNDLED_IMAGES();

  // node_modules/@zip.js/zip.js/lib/zip-core-base.js
  init_configuration();
  init_codec_registry();

  // node_modules/@zip.js/zip.js/lib/core/compression-methods.js
  init_define_AOS_BUNDLED_IMAGES();
  init_constants();
  init_configuration();
  init_codec_registry();
  init_zip_entry_stream();

  // node_modules/@zip.js/zip.js/lib/core/version.js
  init_define_AOS_BUNDLED_IMAGES();

  // node_modules/@zip.js/zip.js/lib/core/util/opfs-temp-stream.js
  init_define_AOS_BUNDLED_IMAGES();
  var DEFAULT_THRESHOLD = 1024 * 1024;

  // node_modules/@zip.js/zip.js/lib/core/util/blob-temp-stream.js
  init_define_AOS_BUNDLED_IMAGES();
  init_compatible_streams();
  var DEFAULT_THRESHOLD2 = 1024 * 1024;

  // node_modules/@zip.js/zip.js/lib/core/util/sync-access-handle-temp-stream.js
  init_define_AOS_BUNDLED_IMAGES();
  var DEFAULT_THRESHOLD3 = 1024 * 1024;
  var READ_CHUNK_SIZE = 512 * 1024;

  // node_modules/@zip.js/zip.js/lib/zip-core-base.js
  var import_meta = {};
  try {
    setDefaultConfiguration({ baseURI: import_meta.url });
  } catch {
  }

  // node_modules/@zip.js/zip.js/lib/zip-module-native.js
  init_define_AOS_BUNDLED_IMAGES();
  init_configuration();

  // node_modules/@zip.js/zip.js/lib/core/streams/zlib-js/zlib-streams.min.js
  init_define_AOS_BUNDLED_IMAGES();
  var { Uint8Array: g, Uint16Array: w, Int32Array: L, TransformStream: Z, Math: H, Error: C, Array: z } = globalThis;
  var pe = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
  var M = new g(0);
  var qe = new w(0);
  var de = [];
  for (let e2 = 0; e2 < 6; e2++) de.push(e2, 0 == e2 ? 8 : 4);
  de.push(0, 1);
  var Se = [];
  for (let e2 = 0; e2 < 14; e2++) Se.push(e2, 0 == e2 ? 4 : 2);
  var Ee = new w([0, 1, 2, 3, 4, 6, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192, 256, 384, 512, 768, 1024, 1536, 2048, 3072, 4096, 6144, 8192, 12288, 16384, 24576]);
  var ge = new w([0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 14, 16, 20, 24, 28, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 0]);
  function W(e2, t2, n2, r2, i2) {
    if (0 == i2) return;
    let f = e2 instanceof g ? e2 : new g(e2.buffer, e2.byteOffset, e2.byteLength), l2 = n2 instanceof g ? n2.subarray(r2, r2 + i2) : new g(n2.buffer, n2.byteOffset + r2, i2);
    f.set(l2, t2);
  }
  function Ve(e2, t2, n2) {
    0 != n2 && (e2 instanceof g ? e2 : new g(e2.buffer, e2.byteOffset, e2.byteLength)).fill(0, t2, t2 + n2);
  }
  function je() {
    return { next_in: M, next_in_index: 0, avail_in: 0, total_in: 0, next_out: M, next_out_index: 0, avail_out: 0, total_out: 0, msg: "", t: 0, i: 0, l: 0, _: void 0 };
  }
  function $e(e2, t2) {
    let n2 = 1 << t2;
    return { o: e2, u: new g(n2), h: n2, k: t2, m: 0, v: 0, A: 0, p: 0 };
  }
  function te(e2) {
    let t2 = [];
    for (let n2 = 0; n2 < e2.length; n2 += 2) {
      let r2 = e2[n2], i2 = e2[n2 + 1];
      for (let e3 = 0; e3 < i2; e3++) t2.push(r2);
    }
    return new w(t2);
  }
  var ne = class {
    constructor(e2, t2) {
      this.M = e2, this.R = t2, this.B = 0;
    }
  };
  var re = class {
    constructor(e2, t2, n2, r2, i2) {
      this.W = e2, this.G = t2, this.V = n2, this.S = r2, this.C = i2;
    }
  };
  function D_(e2) {
    return J_[e2 < -6 || e2 > 2 ? 9 : 2 - e2] || "";
  }
  function we(e2, t2) {
    try {
      e2.msg = D_(t2);
    } catch (n2) {
      e2.msg = "zlib error " + String(t2) + " (" + n2 + ")";
    }
    return t2;
  }
  function Qe(e2, t2) {
    let n2 = e2 >>> 0, r2 = 0;
    for (let e3 = 0; e3 < t2; e3++) r2 = r2 << 1 | 1 & n2, n2 >>>= 1;
    return r2;
  }
  function A(e2, t2) {
    e2.D[e2.H++] = t2;
  }
  function Ae(e2, t2) {
    A(e2, 255 & t2), A(e2, t2 >>> 8 & 255);
  }
  function e_(e2, t2, n2) {
    let r2 = 255 & n2, i2 = 65535 & t2, f = e2.j + e2.I;
    return e2.D[f] = 255 & i2, e2.D[f + 1] = i2 >>> 8 & 255, e2.D[f + 2] = r2, e2.I += 3, i2 = i2 - 1 & 65535, e2.N[__[r2] + ie + 1].L++, e2.Z[y_(i2)].L++, e2.I == e2.J;
  }
  function De(e2, t2) {
    let n2 = 255 & t2, r2 = e2.j + e2.I;
    return e2.D[r2] = 0, e2.D[r2 + 1] = 0, e2.D[r2 + 2] = n2, e2.I += 3, e2.N[n2].L++, e2.I == e2.J;
  }
  function ye(e2) {
    return e2.h - ae;
  }
  function y_(e2) {
    return e2 < 256 ? A_[e2] : A_[256 + (e2 >> 7)];
  }
  function v_(e2) {
    let t2 = Ce + 7, n2 = 1 << t2, r2 = (1 << t2) - 1, i2 = H.floor((t2 + R - 1) / R), f = 1 << 8 + Ce;
    return { ...$e(e2, 15), o: e2, P: 42, O: 0, T: void 0, U: 32767, q: t2, X: n2, F: r2, Y: i2, $: new w(32768), K: new w(n2), ee: f, D: new g(32768), te: 0, ne: 32768, H: 0, re: 0, ie: 0, fe: 0, le: 0, _e: 0, oe: -2, ae: 0, ue: 0, ce: 0, se: 0, he: 0, we: 0, de: 0, be: 0, ge: 0, ke: 0, me: 0, ve: 0, xe: 0, Ae: 0, pe: new L(2 * Te + 1), ye: new g(2 * Te + 1), ze: new w(be + 1), I: 0, J: 0, Me: M, j: 0, Re: 0, Be: 0, We: 8, Ge: 32768, Ve: 0, Se: 0, Ce: 0, N: new z(fe).fill(0).map(() => J()), Z: new z(2 * me + 1).fill(0).map(() => J()), De: new z(2 * oe + 1).fill(0).map(() => J()), He: w_(), je: w_(), Ie: w_() };
  }
  function I_(e2) {
    let t2 = [];
    for (let n2 = 0; n2 < e2.length; n2 += 2) {
      let r2 = e2[n2], i2 = e2[n2 + 1], f = J();
      f.Qe = r2, f.Le = i2, t2.push(f);
    }
    return t2;
  }
  function J() {
    return { L: 0, Qe: 0, Ne: 0, Le: 0 };
  }
  function w_() {
    return new ne([], bn(null, M, 0, 0, 0));
  }
  function bn(e2, t2, n2, r2, i2) {
    return new re(e2, t2, n2, r2, i2);
  }
  function Q_() {
    let e2 = new z(288).fill(0);
    for (let t2 = 0; t2 <= 143; t2++) e2[t2] = 8;
    for (let t2 = 144; t2 <= 255; t2++) e2[t2] = 9;
    for (let t2 = 256; t2 <= 279; t2++) e2[t2] = 7;
    for (let t2 = 280; t2 <= 287; t2++) e2[t2] = 8;
    return e2;
  }
  function k_(e2) {
    let { code: t2, length: n2 } = sn(e2), r2 = new w(2 * e2.length), i2 = 0;
    for (let f = 0; f < e2.length; f++) {
      let e3 = n2[f] || 0, l2 = t2[f] || 0;
      r2[i2++] = e3 ? Qe(l2, e3) : 0, r2[i2++] = e3;
    }
    return new w(r2);
  }
  function et(e2, t2, n2) {
    let r2 = 0;
    for (let n3 = 0; n3 < e2.length; n3++) {
      let i3 = t2[n3] ? 1 << t2[n3] : 1, f2 = e2[n3] + i3 - 1;
      f2 > r2 && (r2 = f2);
    }
    r2 < n2 && (r2 = n2);
    let i2 = new g(r2 + 1);
    for (let n3 = 0; n3 <= r2; n3++) for (let r3 = 0; r3 < e2.length; r3++) {
      let f2 = t2[r3] ? 1 << t2[r3] : 1, l2 = e2[r3];
      if (n3 >= l2 && n3 <= l2 + f2 - 1) {
        i2[n3] = r3;
        break;
      }
    }
    let f = 0;
    for (let n3 = 0; n3 < e2.length - 1; n3++) {
      let r3 = t2[n3] ? 1 << t2[n3] : 1, i3 = e2[n3] + r3 - 1;
      i3 > f && (f = i3);
    }
    return i2[f] = e2.length - 1, i2;
  }
  function _t(e2, t2) {
    let n2 = 0;
    for (let r3 = 0; r3 < e2.length; r3++) {
      let i2 = t2[r3] ? 1 << t2[r3] : 1, f = e2[r3] + i2 - 1;
      f > n2 && (n2 = f);
    }
    let r2 = new g(n2 + 1);
    for (let i2 = 0; i2 <= n2; i2++) for (let n3 = 0; n3 < e2.length; n3++) {
      let f = t2[n3] ? 1 << t2[n3] : 1, l2 = e2[n3];
      if (i2 >= l2 && i2 <= l2 + f - 1) {
        r2[i2] = n3;
        break;
      }
    }
    return r2;
  }
  function tt(e2) {
    let t2 = new g(512), n2 = e2.length - 1;
    for (let r2 = 0; r2 < 256; r2++) t2[r2] = r2 <= n2 ? e2[r2] : e2[n2];
    for (let r2 = 256; r2 <= n2; r2++) {
      let n3 = r2 >> 7;
      t2[256 + (n3 > 255 ? 255 : n3)] = e2[r2];
    }
    for (let e3 = 257; e3 < 512; e3++) 0 == t2[e3] && (t2[e3] = t2[e3 - 1]);
    return t2;
  }
  function sn(e2) {
    let t2 = H.max(...e2), n2 = new z(t2 + 1).fill(0);
    for (let t3 of e2) t3 > 0 && n2[t3]++;
    let r2 = new z(e2.length).fill(0), i2 = new z(t2 + 1).fill(0), f = 0;
    for (let e3 = 1; e3 <= t2; e3++) f = f + n2[e3 - 1] << 1, i2[e3] = f;
    for (let t3 = 0; t3 < e2.length; t3++) {
      let n3 = e2[t3];
      0 != n3 && (r2[t3] = i2[n3]++);
    }
    return { code: r2, length: e2 };
  }
  var Ce = 8;
  var R = 3;
  var ee = 258;
  var ae = ee + R + 1;
  var nt = 4096;
  var Ue = 16;
  var He = ee;
  var hn = 29;
  var ie = 256;
  var Te = ie + 1 + hn;
  var me = 30;
  var oe = 19;
  var fe = 2 * Te + 1;
  var be = 15;
  var rt = 9;
  var at = 255;
  var it = 32;
  var ot = 4;
  var ve = 256;
  var t_ = 16;
  var n_ = 17;
  var r_ = 18;
  var ft = 0;
  var N_ = 1;
  var lt = 2;
  var Q = -1;
  var J_ = ["need dictionary", "stream end", "", "file error", "stream error", "data error", "insufficient memory", "buffer error", ""];
  var a_ = te(de);
  var i_ = te(Se);
  var Be = new w(19);
  Be[16] = 2, Be[17] = 3, Be[18] = 7;
  var xn = k_(Q_());
  var pn = k_(new z(30).fill(5));
  var Fe = I_(xn);
  var R_ = I_(pn);
  var __ = et(ge, a_, ee);
  var A_ = tt(_t(Ee, i_));
  function se(e2, t2, n2) {
    if (void 0 === t2 || void 0 === n2) return 1;
    let r2 = 65535 & e2, i2 = e2 >>> 16 & 65535, f = 0;
    for (; n2 > 0; ) {
      let e3 = n2 > 2e3 ? 2e3 : n2;
      n2 -= e3;
      do {
        r2 = r2 + t2[f++] | 0, i2 = i2 + r2 | 0;
      } while (--e3);
      r2 %= 65521, i2 %= 65521;
    }
    return (i2 << 16 | r2) >>> 0;
  }
  var Pe = [[], [], [], [], [], [], [], []];
  for (let e2 = 0; e2 < 256; e2++) {
    let t2 = e2;
    for (let e3 = 0; e3 < 8; e3++) t2 = 1 & t2 ? 3988292384 ^ t2 >>> 1 : t2 >>> 1;
    Pe[0][e2] = t2;
  }
  for (let e2 = 0; e2 < 256; e2++) for (let t2 = 1; t2 < 8; t2++) {
    let n2 = Pe[t2 - 1][e2];
    Pe[t2][e2] = n2 >>> 8 ^ Pe[0][255 & n2];
  }
  var [ut, Sn, En, gn, Tn, wn, An, Dn] = Pe;
  function G(e2 = 0, t2, n2) {
    if (!t2) return 0;
    void 0 === n2 && (n2 = t2.length);
    let r2 = 0 | ~e2, i2 = 0;
    if ((n2 = H.min(n2, t2.length)) >= 8) {
      let e3 = new DataView(t2.buffer, t2.byteOffset, n2), f = n2 - 8;
      for (; i2 <= f; i2 += 8) {
        let t3 = r2 ^ e3.getInt32(i2, true), n3 = e3.getInt32(i2 + 4, true);
        r2 = Dn[255 & t3] ^ An[t3 >>> 8 & 255] ^ wn[t3 >>> 16 & 255] ^ Tn[t3 >>> 24 & 255] ^ gn[255 & n3] ^ En[n3 >>> 8 & 255] ^ Sn[n3 >>> 16 & 255] ^ ut[n3 >>> 24 & 255];
      }
    }
    for (; i2 < n2; i2++) r2 = r2 >>> 8 ^ ut[255 & (r2 ^ t2[i2])];
    return (4294967295 ^ r2) >>> 0;
  }
  function xt(e2) {
    16 == e2.p ? (Ae(e2, e2.A), e2.A = 0, e2.p = 0) : e2.p >= 8 && (A(e2, e2.A), e2.A >>= 8, e2.p -= 8);
  }
  function pt(e2) {
    e2.p > 8 ? Ae(e2, e2.A) : e2.p > 0 && A(e2, e2.A), e2.Re = 1 + (e2.p - 1 & 7), e2.A = 0, e2.p = 0;
  }
  function yn(e2, t2, n2) {
    let r2, i2, f = [], l2 = 0;
    for (r2 = 1; r2 <= be; r2++) l2 = l2 + n2[r2 - 1] << 1, f[r2] = l2;
    for (i2 = 0; i2 <= t2; i2++) {
      let t3 = e2[i2].Le;
      0 != t3 && (e2[i2].Qe = Qe(f[t3]++, t3));
    }
  }
  function B(e2, t2, n2) {
    e2.p > Ue - n2 ? (e2.A = 65535 & (e2.A | t2 << e2.p), Ae(e2, e2.A), e2.A = t2 >> Ue - e2.p & 65535, e2.p += n2 - Ue) : (e2.A = 65535 & (e2.A | t2 << e2.p), e2.p += n2);
  }
  function St(e2) {
    for (let t2 = 0; t2 < e2.N.length; t2++) e2.N[t2].L = 0;
    for (let t2 = 0; t2 < e2.Z.length; t2++) e2.Z[t2].L = 0;
    for (let t2 = 0; t2 < e2.De.length; t2++) e2.De[t2].L = 0;
    e2.N[ve].L = 1, e2.ie = e2.fe = 0, e2.I = e2.le = 0;
  }
  function Et(e2) {
    if (e2.N && e2.N.length >= fe) for (let t2 = 0; t2 < fe; t2++) e2.N[t2] = J();
    else {
      e2.N = [];
      for (let t2 = 0; t2 < fe; t2++) e2.N.push(J());
    }
    if (e2.Z && e2.Z.length >= 2 * me + 1) for (let t2 = 0; t2 < 2 * me + 1; t2++) e2.Z[t2] = J();
    else {
      e2.Z = [];
      for (let t2 = 0; t2 < 2 * me + 1; t2++) e2.Z.push(J());
    }
    if (e2.De && e2.De.length >= 2 * oe + 1) for (let t2 = 0; t2 < 2 * oe + 1; t2++) e2.De[t2] = J();
    else {
      e2.De = [];
      for (let t2 = 0; t2 < 2 * oe + 1; t2++) e2.De.push(J());
    }
    e2.He = new ne(e2.N, new re(Fe, a_, ie + 1, Te, be)), e2.je = new ne(e2.Z, new re(R_, i_, 0, me, be)), e2.Ie = new ne(e2.De, new re(null, Be, 0, oe, 7)), e2.A = 0, e2.p = 0, e2.Re = 0, St(e2);
  }
  var he = 1;
  function vn(e2, t2, n2) {
    return n2 = e2.pe[he], e2.pe[he] = e2.pe[e2.Se--], z_(e2, t2, he), n2;
  }
  function mt(e2, t2, n2, r2) {
    return e2[t2].L < e2[n2].L || e2[t2].L == e2[n2].L && r2[t2] <= r2[n2];
  }
  function z_(e2, t2, n2) {
    let r2 = e2.pe[n2], i2 = n2 << 1;
    for (; i2 <= e2.Se && (i2 < e2.Se && mt(t2, e2.pe[i2 + 1], e2.pe[i2], e2.ye) && i2++, !mt(t2, r2, e2.pe[i2], e2.ye)); ) e2.pe[n2] = e2.pe[i2], n2 = i2, i2 <<= 1;
    e2.pe[n2] = r2;
  }
  function In(e2, t2) {
    let n2, r2, i2, f, l2, _, o2 = t2.M, a = t2.B, u2 = t2.R.W, c2 = t2.R.G, s = t2.R.V, h = t2.R.C, w2 = 0;
    for (f = 0; f <= be; f++) e2.ze[f] = 0;
    for (o2[e2.pe[e2.Ce]].Le = 0, n2 = e2.Ce + 1; n2 < fe; n2++) r2 = e2.pe[n2], f = o2[o2[r2].Ne].Le + 1, f > h && (f = h, w2++), o2[r2].Le = f, !(r2 > a) && (e2.ze[f]++, l2 = 0, r2 >= s && (l2 = c2[r2 - s]), _ = o2[r2].L, e2.ie += _ * (f + l2), u2 && (e2.fe += _ * (u2[r2].Le + l2)));
    if (0 != w2) {
      do {
        for (f = h - 1; 0 == e2.ze[f]; ) f--;
        e2.ze[f]--, e2.ze[f + 1] += 2, e2.ze[h]--, w2 -= 2;
      } while (w2 > 0);
      for (f = h; 0 != f; f--) for (r2 = e2.ze[f]; 0 != r2; ) i2 = e2.pe[--n2], !(i2 > a) && (o2[i2].Le != f && (e2.ie += (f - o2[i2].Le) * o2[i2].L, o2[i2].Le = f), r2--);
    }
  }
  function O_(e2, t2) {
    let n2, r2, i2, f = t2.M, l2 = t2.R.W, _ = t2.R.S, o2 = -1;
    for (e2.Se = 0, e2.Ce = fe, n2 = 0; n2 < _; n2++) 0 != f[n2].L ? (e2.pe[++e2.Se] = o2 = n2, e2.ye[n2] = 0) : f[n2].Le = 0;
    for (; e2.Se < 2; ) i2 = e2.pe[++e2.Se] = o2 < 2 ? ++o2 : 0, f[i2].L = 1, e2.ye[i2] = 0, e2.ie--, l2 && (e2.fe -= l2[i2].Le);
    for (t2.B = o2, n2 = H.floor(e2.Se / 2); n2 >= 1; n2--) z_(e2, f, n2);
    i2 = _;
    do {
      n2 = vn(e2, f, n2), r2 = e2.pe[he], e2.pe[--e2.Ce] = n2, e2.pe[--e2.Ce] = r2, f[i2].L = f[n2].L + f[r2].L, e2.ye[i2] = (e2.ye[n2] >= e2.ye[r2] ? e2.ye[n2] : e2.ye[r2]) + 1, f[n2].Ne = f[r2].Ne = i2, e2.pe[he] = i2++, z_(e2, f, he);
    } while (e2.Se >= 2);
    e2.pe[--e2.Ce] = e2.pe[he], In(e2, t2), yn(f, t2.B, e2.ze);
  }
  function bt(e2, t2, n2) {
    let r2, i2, f = -1, l2 = t2[0].Le, _ = 0, o2 = 7, a = 4;
    for (0 == l2 && (o2 = 138, a = 3), t2[n2 + 1].Le = 65535, r2 = 0; r2 <= n2; r2++) i2 = l2, l2 = t2[r2 + 1].Le, !(++_ < o2 && i2 == l2) && (_ < a ? e2.De[i2].L += _ : 0 != i2 ? (i2 != f && e2.De[i2].L++, e2.De[t_].L++) : _ <= 10 ? e2.De[n_].L++ : e2.De[r_].L++, _ = 0, f = i2, 0 == l2 ? (o2 = 138, a = 3) : i2 == l2 ? (o2 = 6, a = 3) : (o2 = 7, a = 4));
  }
  function st(e2, t2, n2) {
    let r2, i2 = -1, f = t2[0].Le, l2 = 0, _ = 7, o2 = 4;
    0 == f && (_ = 138, o2 = 3);
    for (let a = 0; a <= n2; a++) if (r2 = f, f = t2[a + 1].Le, !(++l2 < _ && r2 == f)) {
      if (l2 < o2) do {
        B(e2, e2.De[r2].Qe, e2.De[r2].Le);
      } while (0 != --l2);
      else 0 != r2 ? (r2 != i2 && (B(e2, e2.De[r2].Qe, e2.De[r2].Le), l2--), B(e2, e2.De[t_].Qe, e2.De[t_].Le), B(e2, l2 - 3, 2)) : l2 <= 10 ? (B(e2, e2.De[n_].Qe, e2.De[n_].Le), B(e2, l2 - 3, 3)) : (B(e2, e2.De[r_].Qe, e2.De[r_].Le), B(e2, l2 - 11, 7));
      l2 = 0, i2 = r2, 0 == f ? (_ = 138, o2 = 3) : r2 == f ? (_ = 6, o2 = 3) : (_ = 7, o2 = 4);
    }
  }
  function kn(e2) {
    let t2;
    for (bt(e2, e2.N, e2.He.B), bt(e2, e2.Z, e2.je.B), O_(e2, e2.Ie), t2 = oe - 1; t2 >= 3 && 0 == e2.De[pe[t2]].Le; t2--) ;
    return e2.ie += 3 * (t2 + 1) + 5 + 5 + 4, t2;
  }
  function Nn(e2, t2, n2, r2) {
    let i2;
    for (B(e2, t2 - 257, 5), B(e2, n2 - 1, 5), B(e2, r2 - 4, 4), i2 = 0; i2 < r2; i2++) B(e2, e2.De[pe[i2]].Le, 3);
    st(e2, e2.N, t2 - 1), st(e2, e2.Z, n2 - 1);
  }
  function Ze(e2, t2, n2, r2, i2 = 0) {
    B(e2, (ft << 1) + r2, 3), pt(e2), Ae(e2, n2), Ae(e2, ~n2), n2 && t2 && W(e2.D, e2.H, t2, i2, n2), e2.H += n2;
  }
  function gt(e2) {
    xt(e2);
  }
  function Tt(e2) {
    B(e2, N_ << 1, 3), B(e2, Fe[ve].Qe, Fe[ve].Le), xt(e2);
  }
  function ht(e2, t2, n2) {
    let r2, i2, f, l2, _ = 0;
    if (0 != e2.I) do {
      r2 = 255 & e2.Me[_], r2 += (255 & e2.Me[_ + 1]) << 8, i2 = e2.Me[_ + 2], _ += 3, 0 == r2 ? B(e2, t2[i2].Qe, t2[i2].Le) : (f = __[i2], B(e2, t2[f + ie + 1].Qe, t2[f + ie + 1].Le), l2 = a_[f], 0 != l2 && (i2 -= ge[f], B(e2, i2, l2)), r2--, f = y_(r2), B(e2, n2[f].Qe, n2[f].Le), l2 = i_[f], 0 != l2 && (r2 -= Ee[f], B(e2, r2, l2)));
    } while (_ < e2.I);
    B(e2, t2[ve].Qe, t2[ve].Le);
  }
  function Rn(e2) {
    let t2, n2 = 4093624447;
    for (t2 = 0; t2 <= 31; t2++, n2 >>= 1) if (1 & n2 && 0 != e2.N[t2].L) return 0;
    if (0 != e2.N[9].L || 0 != e2.N[10].L || 0 != e2.N[13].L) return 1;
    for (t2 = 32; t2 < ie; t2++) if (0 != e2.N[t2].L) return 1;
    return 0;
  }
  function wt(e2, t2, n2, r2, i2 = 0) {
    let f, l2, _ = 0;
    e2.ge > 0 ? (2 == e2.o.t && (e2.o.t = Rn(e2)), O_(e2, e2.He), O_(e2, e2.je), _ = kn(e2), f = e2.ie + 3 + 7 >> 3, l2 = e2.fe + 3 + 7 >> 3, (l2 <= f || 4 == e2.ke) && (f = l2)) : f = l2 = n2 + 5, n2 + 4 <= f && t2 ? Ze(e2, t2, n2, r2, i2) : l2 == f ? (B(e2, (N_ << 1) + r2, 3), ht(e2, Fe, R_)) : (B(e2, (lt << 1) + r2, 3), Nn(e2, e2.He.B + 1, e2.je.B + 1, _ + 1), ht(e2, e2.N, e2.Z)), St(e2), r2 && pt(e2);
  }
  function vt() {
    let e2 = je();
    return e2._ = v_(e2), e2;
  }
  var We = [{ Ze: Ot, Je: 0, Pe: 0, Oe: 0, Te: 0 }, { Ze: U_, Je: 4, Pe: 4, Oe: 8, Te: 4 }, { Ze: U_, Je: 4, Pe: 5, Oe: 16, Te: 8 }, { Ze: U_, Je: 4, Pe: 6, Oe: 32, Te: 32 }, { Ze: Ne, Je: 4, Pe: 4, Oe: 16, Te: 16 }, { Ze: Ne, Je: 8, Pe: 16, Oe: 32, Te: 32 }, { Ze: Ne, Je: 8, Pe: 16, Oe: 128, Te: 128 }, { Ze: Ne, Je: 8, Pe: 32, Oe: 128, Te: 256 }, { Ze: Ne, Je: 32, Pe: 128, Oe: 258, Te: 1024 }, { Ze: Ne, Je: 32, Pe: 258, Oe: 258, Te: 4096 }];
  function At(e2) {
    return 2 * e2 - (e2 > 4 ? 9 : 0);
  }
  function l_(e2, t2, n2) {
    return ((t2 << e2.Y ^ n2) & e2.F) >>> 0;
  }
  function u_(e2, t2) {
    e2.be = l_(e2, e2.be, e2.u[t2 + (R - 1)]);
    let n2 = e2.$[t2 & e2.U] = e2.K[e2.be];
    return e2.K[e2.be] = t2, n2;
  }
  function It(e2) {
    e2.K[e2.X - 1] = 0, Ve(e2.K, 0, (e2.X - 1) * e2.K.BYTES_PER_ELEMENT);
  }
  function Bn(e2) {
    let t2, n2, r2 = e2.h;
    for (t2 = e2.X; t2 > 0; ) t2--, n2 = e2.K[t2], e2.K[t2] = n2 >= r2 ? n2 - r2 : 0;
    for (t2 = r2; t2 > 0; ) t2--, n2 = e2.$[t2], e2.$[t2] = n2 >= r2 ? n2 - r2 : 0;
  }
  function H_(e2, t2, n2, r2) {
    let i2 = e2.avail_in;
    return i2 > r2 && (i2 = r2), 0 == i2 ? 0 : (e2.avail_in -= i2, W(t2, n2, e2.next_in, e2.next_in_index, i2), 1 == e2._.O ? e2.i = se(e2.i, new g(t2.buffer, t2.byteOffset + n2, i2), i2) : 2 == e2._.O && (e2.i = G(e2.i, new g(t2.buffer, t2.byteOffset + n2, i2), i2)), e2.next_in_index += i2, e2.total_in += i2, i2);
  }
  function c_(e2) {
    let t2, n2, r2 = e2.h;
    do {
      if (n2 = e2.Ge - e2.ce - e2.ue, 0 == n2 && 0 == e2.ue && 0 == e2.ce ? n2 = r2 : -1 == n2 && n2--, e2.ue >= r2 + ye(e2) && (W(e2.u, 0, e2.u, r2, r2 - n2), e2.Ve -= r2, e2.ue -= r2, e2.ae -= r2, e2._e > e2.ue && (e2._e = e2.ue), Bn(e2), n2 += r2), 0 == e2.o.avail_in) break;
      if (t2 = H_(e2.o, e2.u, e2.ue + e2.ce, n2), e2.ce += t2, e2.ce + e2._e >= R) {
        let t3 = e2.ue - e2._e;
        for (e2.be = e2.u[t3], e2.be = l_(e2, e2.be, e2.u[t3 + 1]); e2._e && (e2.be = l_(e2, e2.be, e2.u[t3 + R - 1]), e2.$[t3 & e2.U] = e2.K[e2.be], e2.K[e2.be] = t3, t3++, e2._e--, !(e2.ce + e2._e < R)); ) ;
      }
    } while (e2.ce < ae && 0 != e2.o.avail_in);
    if (e2.m < e2.Ge) {
      let t3, n3 = e2.ue + e2.ce;
      e2.m < n3 ? (t3 = e2.Ge - n3, t3 > He && (t3 = He), Ve(e2.u, n3, t3), e2.m = n3 + t3) : e2.m < n3 + He && (t3 = n3 + He - e2.m, t3 > e2.Ge - e2.m && (t3 = e2.Ge - e2.m), Ve(e2.u, e2.m, t3), e2.m += t3);
    }
  }
  function kt(e2, t2, n2 = 8, r2 = 15, i2 = Ce, f = 0) {
    let l2 = 1;
    if (!e2) return -2;
    if (e2.msg = "", -1 == t2 && (t2 = 6), r2 < 0) {
      if (l2 = 0, r2 < -15) return -2;
      r2 = -r2;
    } else r2 > 15 && (l2 = 2, r2 -= 16);
    if (i2 < 1 || i2 > rt || 8 != n2 || r2 < 8 || r2 > 15 || t2 < 0 || t2 > 9 || f < 0 || f > 4 || 8 == r2 && 1 != l2) return -2;
    8 == r2 && (r2 = 9);
    let _ = v_(e2);
    return _ ? (e2._ = _, _.o = e2, _.P = 42, _.O = l2, _.T = void 0, _.k = r2, _.h = 1 << _.k, _.U = _.h - 1, _.q = i2 + 7, _.X = 1 << _.q, _.F = _.X - 1, _.Y = (_.q + R - 1) / R, _.u = new g(2 * _.h), _.$ = new w(_.h), _.K = new w(_.X), _.m = 0, _.ee = 1 << i2 + 6, _.D = new g(_.ee * ot), _.ne = 4 * _.ee, _.u && _.$ && _.K && _.D ? (_.Me = _.D.subarray(_.ee), _.j = _.te + _.ee, _.J = 3 * (_.ee - 1), _.ge = t2, _.ke = f, _.We = n2, Zn(e2)) : (_.P = 666, e2.msg = D_(-4), Z_(e2), -4)) : -4;
  }
  function P_(e2) {
    if (null == e2) return true;
    let t2 = e2._;
    return !t2 || t2.o != e2 || 42 != t2.P && 57 != t2.P && 69 != t2.P && 73 != t2.P && 91 != t2.P && 103 != t2.P && 113 != t2.P && 666 != t2.P;
  }
  function Fn(e2) {
    let t2;
    return P_(e2) ? -2 : (e2.total_in = e2.total_out = 0, e2.msg = "", e2.t = 2, t2 = e2._, t2.H = 0, t2.re = t2.te, t2.O < 0 && (t2.O = -t2.O), t2.P = 2 == t2.O ? 57 : 42, e2.i = 2 == t2.O ? G(0) : se(0), t2.oe = -2, Et(t2), 0);
  }
  function Pn(e2) {
    e2.Ge = 2 * e2.h, It(e2), e2.Ae = We[e2.ge].Pe, e2.me = We[e2.ge].Je, e2.ve = We[e2.ge].Oe, e2.xe = We[e2.ge].Te, e2.ue = 0, e2.ae = 0, e2.ce = 0, e2._e = 0, e2.se = e2.he = R - 1, e2.de = 0, e2.be = 0;
  }
  function Zn(e2) {
    let t2 = Fn(e2);
    return 0 == t2 && Pn(e2._), t2;
  }
  function Me(e2, t2) {
    A(e2, t2 >> 8), A(e2, 255 & t2);
  }
  function V(e2) {
    let t2, n2 = e2._;
    gt(n2), t2 = n2.H, t2 > e2.avail_out && (t2 = e2.avail_out), 0 != t2 && (W(e2.next_out, e2.next_out_index, n2.D, n2.re, t2), e2.next_out_index += t2, n2.re += t2, e2.total_out += t2, e2.avail_out -= t2, n2.H -= t2, 0 == n2.H && (n2.re = n2.te));
  }
  function Ie(e2, t2) {
    let n2 = e2._;
    n2.T && n2.T.Ue && (e2.i = G(e2.i, new g(n2.D.buffer, n2.te + t2, n2.H - t2), n2.H - t2));
  }
  function Nt(e2, t2) {
    let n2, r2 = e2._;
    if (P_(e2) || t2 > 5 || t2 < 0) return we(e2, -2);
    if (!e2.next_out || 0 != e2.avail_in && !e2.next_in || 666 == r2.P && 4 != t2) return we(e2, -2);
    if (0 == e2.avail_out) return we(e2, -5);
    if (n2 = r2.oe, r2.oe = t2, 0 != r2.H) {
      if (V(e2), 0 == e2.avail_out) return r2.oe = Q, 0;
    } else if (0 == e2.avail_in && At(t2) <= At(n2) && 4 != t2) return we(e2, -5);
    if (666 == r2.P && 0 != e2.avail_in) return we(e2, -5);
    if (42 == r2.P && 0 == r2.O && (r2.P = 113), 42 == r2.P) {
      let t3, n3 = 8 + (r2.k - 8 << 4) << 8;
      if (t3 = r2.ke >= 2 || r2.ge < 2 ? 0 : r2.ge < 6 ? 1 : 6 == r2.ge ? 2 : 3, n3 |= t3 << 6, 0 != r2.ue && (n3 |= it), n3 += 31 - n3 % 31, Me(r2, n3), 0 != r2.ue && (Me(r2, e2.i >> 16), Me(r2, 65535 & e2.i)), e2.i = 1, r2.P = 113, V(e2), 0 != r2.H) return r2.oe = Q, 0;
    }
    if (57 == r2.P) {
      if (e2.i = G(0), A(r2, 31), A(r2, 139), A(r2, 8), r2.T) A(r2, (r2.T.Ee ? 1 : 0) + (r2.T.Ue ? 2 : 0) + (null == r2.T.qe ? 0 : 4) + (null == r2.T.Xe ? 0 : 8) + (null == r2.T.Fe ? 0 : 16)), A(r2, 255 & r2.T.Ye), A(r2, r2.T.Ye >>> 8 & 255), A(r2, r2.T.Ye >>> 16 & 255), A(r2, r2.T.Ye >>> 24 & 255), A(r2, 9 == r2.ge ? 2 : r2.ke >= 2 || r2.ge < 2 ? 4 : 0), A(r2, 255 & r2.T.$e), null != r2.T.qe && (A(r2, 255 & r2.T.Ke), A(r2, r2.T.Ke >>> 8 & 255)), r2.T.Ue && (e2.i = G(e2.i, r2.D, r2.H)), r2.Be = 0, r2.P = 69;
      else if (A(r2, 0), A(r2, 0), A(r2, 0), A(r2, 0), A(r2, 0), A(r2, 9 == r2.ge ? 2 : r2.ke >= 2 || r2.ge < 2 ? 4 : 0), A(r2, at), r2.P = 113, V(e2), 0 != r2.H) return r2.oe = Q, 0;
    }
    if (69 == r2.P) {
      if (r2.T && null != r2.T.qe) {
        let t3 = r2.H, n3 = (65535 & r2.T.Ke) - r2.Be;
        for (; r2.H + n3 > r2.ne; ) {
          let i2 = r2.ne - r2.H;
          if (W(r2.D, r2.H, r2.T.qe, r2.Be, i2), r2.H = r2.ne, Ie(e2, t3), r2.Be += i2, V(e2), 0 != r2.H) return r2.oe = Q, 0;
          t3 = 0, n3 -= i2;
        }
        W(r2.D, r2.H, r2.T.qe, r2.Be, n3), r2.H += n3, Ie(e2, t3), r2.Be = 0;
      }
      r2.P = 73;
    }
    if (73 == r2.P) {
      if (r2.T && r2.T.Xe && r2.T.Xe.length) {
        let t3, n3 = r2.H;
        do {
          if (r2.H == r2.ne) {
            if (Ie(e2, n3), V(e2), 0 != r2.H) return r2.oe = Q, 0;
            n3 = 0;
          }
          t3 = r2.T.Xe[r2.Be++], A(r2, t3);
        } while (0 != t3);
        Ie(e2, n3), r2.Be = 0;
      }
      r2.P = 91;
    }
    if (91 == r2.P) {
      if (r2.T && r2.T.Fe && r2.T.Fe.length) {
        let t3, n3 = r2.H;
        do {
          if (r2.H == r2.ne) {
            if (Ie(e2, n3), V(e2), 0 != r2.H) return r2.oe = Q, 0;
            n3 = 0;
          }
          t3 = r2.T.Fe[r2.Be++], A(r2, t3);
        } while (0 != t3);
        Ie(e2, n3);
      }
      r2.P = 103;
    }
    if (103 == r2.P) {
      if (r2.T && r2.T.Ue) {
        if (r2.H + 2 > r2.ne && (V(e2), 0 != r2.H)) return r2.oe = Q, 0;
        A(r2, 255 & e2.i), A(r2, e2.i >>> 8 & 255), e2.i = G(0);
      }
      if (r2.P = 113, V(e2), 0 != r2.H) return r2.oe = Q, 0;
    }
    if (0 != e2.avail_in || 0 != r2.ce || 0 != t2 && 666 != r2.P) {
      let n3 = 0 == r2.ge ? Ot(r2, t2) : 2 == r2.ke ? Wn(r2, t2) : 3 == r2.ke ? Mn(r2, t2) : We[r2.ge].Ze(r2, t2);
      if ((2 == n3 || 3 == n3) && (r2.P = 666), 0 == n3 || 2 == n3) return 0 == e2.avail_out && (r2.oe = Q), 0;
      if (1 == n3 && (1 == t2 ? Tt(r2) : 5 != t2 && (Ze(r2, null, 0, 0), 3 == t2 && (It(r2), 0 == r2.ce && (r2.ue = 0, r2.ae = 0, r2._e = 0))), V(e2), 0 == e2.avail_out)) return r2.oe = Q, 0;
    }
    return 4 != t2 ? 0 : r2.O <= 0 ? 1 : (2 == r2.O ? (A(r2, 255 & e2.i), A(r2, e2.i >>> 8 & 255), A(r2, e2.i >>> 16 & 255), A(r2, e2.i >>> 24 & 255), A(r2, 255 & e2.total_in), A(r2, e2.total_in >>> 8 & 255), A(r2, e2.total_in >>> 16 & 255), A(r2, e2.total_in >>> 24 & 255)) : (Me(r2, e2.i >>> 16 & 65535), Me(r2, 65535 & e2.i)), V(e2), r2.O > 0 && (r2.O = -r2.O), 0 != r2.H ? 0 : 1);
  }
  function Z_(e2) {
    if (P_(e2)) return -2;
    let t2 = e2._, n2 = t2.P;
    return t2.u = M, t2.$ = qe, t2.K = qe, t2.D = M, t2.Me = M, t2.pe = new L(0), t2.ye = M, t2.ze = qe, t2.N.length = 0, t2.Z.length = 0, t2.De.length = 0, t2.T = void 0, t2.te = 0, t2.re = 0, t2.j = 0, 113 == n2 ? -3 : 0;
  }
  function Rt(e2, t2) {
    let n2, r2, i2 = e2.xe, f = e2.ue, l2 = e2.he, _ = e2.ve, o2 = e2.ue > ye(e2) ? e2.ue - ye(e2) : 0, a = e2.$, u2 = e2.U, c2 = e2.u, s = e2.ce, h = ee < s ? ee : s, w2 = c2[f], d = c2[f + 1], b = c2[f + l2 - 1], g2 = c2[f + l2];
    l2 >= e2.me && (i2 >>= 2), _ > s && (_ = s);
    do {
      if (n2 = t2, c2[n2 + l2] != g2 || c2[n2 + l2 - 1] != b || c2[n2] != w2 || c2[n2 + 1] != d) continue;
      let i3 = 2;
      for (; i3 < h && c2[f + i3] == c2[n2 + i3]; ) i3++;
      if (r2 = i3, r2 > l2) {
        if (e2.Ve = t2, l2 = r2, r2 >= _) break;
        b = c2[f + l2 - 1], g2 = c2[f + l2];
      }
    } while ((t2 = a[t2 & u2]) > o2 && 0 != --i2);
    return l2 <= s ? l2 : s;
  }
  function zt(e2, t2) {
    wt(e2, e2.u, e2.ue - e2.ae, t2, e2.ae), e2.ae = e2.ue, V(e2.o);
  }
  function j(e2, t2) {
    return zt(e2, t2 ? 1 : 0), 0 == e2.o.avail_out ? t2 ? 2 : 0 : null;
  }
  var Dt = 65535;
  function ke(e2, t2) {
    return e2 < t2 ? e2 : t2;
  }
  function Ot(e2, t2) {
    let n2, r2, i2, f = ke(e2.ne - 5, e2.h), l2 = 0, _ = e2.o.avail_in;
    do {
      if (n2 = Dt, i2 = e2.p + 42 >> 3, e2.o.avail_out < i2 || (i2 = e2.o.avail_out - i2, r2 = e2.ue - e2.ae, n2 > r2 + e2.o.avail_in && (n2 = r2 + e2.o.avail_in), n2 > i2 && (n2 = i2), n2 < f && (0 == n2 && 4 != t2 || 0 == t2 || n2 != r2 + e2.o.avail_in))) break;
      l2 = 4 == t2 && n2 == r2 + e2.o.avail_in ? 1 : 0, Ze(e2, null, 0, l2), e2.D[e2.H - 4] = n2, e2.D[e2.H - 3] = n2 >> 8, e2.D[e2.H - 2] = ~n2, e2.D[e2.H - 1] = ~n2 >> 8, V(e2.o), r2 && (r2 > n2 && (r2 = n2), W(e2.o.next_out, e2.o.next_out_index, e2.u, e2.ae, r2), e2.o.next_out_index += r2, e2.o.avail_out -= r2, e2.o.total_out += r2, e2.ae += r2, n2 -= r2), n2 && (H_(e2.o, e2.o.next_out, e2.o.next_out_index, n2), e2.o.next_out_index += n2, e2.o.avail_out -= n2, e2.o.total_out += n2);
    } while (0 == l2);
    if (_ -= e2.o.avail_in, _) {
      if (_ >= e2.h) {
        e2.le = 2;
        let t3 = e2.o.next_in_index - e2.h;
        W(e2.u, 0, e2.o.next_in, t3, e2.h), e2.ue = e2.h, e2._e = e2.ue;
      } else e2.Ge - e2.ue <= _ && (e2.ue -= e2.h, W(e2.u, 0, e2.u, e2.h, e2.ue), e2.le < 2 && e2.le++, e2._e > e2.ue && (e2._e = e2.ue)), W(e2.u, e2.ue, e2.o.next_in, e2.o.next_in_index - _, _), e2.ue += _, e2._e += ke(_, e2.h - e2._e);
      e2.ae = e2.ue;
    }
    return e2.m < e2.ue && (e2.m = e2.ue), l2 ? (e2.Re = 8, 3) : 0 != t2 && 4 != t2 && 0 == e2.o.avail_in && e2.ue == e2.ae ? 1 : (i2 = e2.Ge - e2.ue, e2.o.avail_in > i2 && e2.ae >= e2.h && (e2.ae -= e2.h, e2.ue -= e2.h, W(e2.u, 0, e2.u, e2.h, e2.ue), e2.le < 2 && e2.le++, i2 += e2.h, e2._e > e2.ue && (e2._e = e2.ue)), i2 > e2.o.avail_in && (i2 = e2.o.avail_in), i2 && (H_(e2.o, e2.u, e2.ue, i2), e2.ue += i2, e2._e += ke(i2, e2.h - e2._e)), e2.m < e2.ue && (e2.m = e2.ue), i2 = e2.p + 42 >> 3, i2 = ke(e2.ne - i2, Dt), f = ke(i2, e2.h), r2 = e2.ue - e2.ae, (r2 >= f || (r2 || 4 == t2) && 0 != t2 && 0 == e2.o.avail_in && r2 <= i2) && (n2 = ke(r2, i2), l2 = 4 == t2 && 0 == e2.o.avail_in && n2 == r2 ? 1 : 0, Ze(e2, e2.u, n2, l2, e2.ae), e2.ae += n2, V(e2.o)), l2 && (e2.Re = 8), l2 ? 2 : 0);
  }
  function U_(e2, t2) {
    let n2, r2 = false;
    for (; ; ) {
      if (e2.ce < ae) {
        if (c_(e2), e2.ce < ae && 0 == t2) return 0;
        if (0 == e2.ce) break;
      }
      if (n2 = 0, e2.ce >= R && (n2 = u_(e2, e2.ue)), 0 != n2 && e2.ue - n2 <= ye(e2) && (e2.se = Rt(e2, n2)), e2.se >= R) if (e2.ue, e2.Ve, e2.se, r2 = e_(e2, e2.ue - e2.Ve, e2.se - R), e2.ce -= e2.se, e2.se <= e2.Ae && e2.ce >= R) {
        e2.se--;
        do {
          e2.ue++, n2 = u_(e2, e2.ue);
        } while (0 != --e2.se);
        e2.ue++;
      } else e2.ue += e2.se, e2.se = 0, e2.be = e2.u[e2.ue], e2.be = l_(e2, e2.be, e2.u[e2.ue + 1]);
      else r2 = De(e2, e2.u[e2.ue]), e2.ce--, e2.ue++;
      if (r2) {
        let t3 = j(e2, false);
        if (null != t3) return t3;
      }
    }
    if (e2._e = e2.ue < R - 1 ? e2.ue : R - 1, 4 == t2) {
      let t3 = j(e2, true);
      return null != t3 ? t3 : 3;
    }
    if (e2.I) {
      let t3 = j(e2, false);
      if (null != t3) return t3;
    }
    return 1;
  }
  function Ne(e2, t2) {
    let n2, r2 = false;
    for (; ; ) {
      if (e2.ce < ae) {
        if (c_(e2), e2.ce < ae && 0 == t2) return 0;
        if (0 == e2.ce) break;
      }
      if (n2 = 0, e2.ce >= R && (n2 = u_(e2, e2.ue)), e2.he = e2.se, e2.we = e2.Ve, e2.se = R - 1, 0 != n2 && e2.he < e2.Ae && e2.ue - n2 <= ye(e2) && (e2.se = Rt(e2, n2), e2.se <= 5 && (1 == e2.ke || e2.se == R && e2.ue - e2.Ve > nt) && (e2.se = R - 1)), e2.he >= R && e2.se <= e2.he) {
        let t3 = e2.ue + e2.ce - R;
        e2.ue, e2.we, e2.he, r2 = e_(e2, e2.ue - 1 - e2.we, e2.he - R), e2.ce -= e2.he - 1, e2.he -= 2;
        do {
          ++e2.ue <= t3 && (n2 = u_(e2, e2.ue));
        } while (0 != --e2.he);
        if (e2.de = 0, e2.se = R - 1, e2.ue++, r2) {
          let t4 = j(e2, false);
          if (null != t4) return t4;
        }
      } else if (e2.de) {
        if (r2 = De(e2, e2.u[e2.ue - 1]), r2 && zt(e2, 0), e2.ue++, e2.ce--, 0 == e2.o.avail_out) return 0;
      } else e2.de = 1, e2.ue++, e2.ce--;
    }
    if (e2.de && (r2 = De(e2, e2.u[e2.ue - 1]), e2.de = 0), e2._e = e2.ue < R - 1 ? e2.ue : R - 1, 4 == t2) {
      let t3 = j(e2, true);
      return null != t3 ? t3 : 3;
    }
    if (e2.I) {
      let t3 = j(e2, false);
      if (null != t3) return t3;
    }
    return 1;
  }
  function Mn(e2, t2) {
    let n2, r2, i2, f;
    for (; ; ) {
      if (e2.ce <= ee) {
        if (c_(e2), e2.ce <= ee && 0 == t2) return 0;
        if (0 == e2.ce) break;
      }
      if (e2.se = 0, e2.ce >= R && e2.ue > 0 && (i2 = e2.ue - 1, r2 = e2.u[i2], r2 == ++i2 && r2 == ++i2 && r2 == ++i2)) {
        f = e2.ue + ee;
        do {
        } while (r2 == ++i2 && r2 == ++i2 && r2 == ++i2 && r2 == ++i2 && r2 == ++i2 && r2 == ++i2 && r2 == ++i2 && r2 == ++i2 && i2 < f);
        e2.se = ee - (f - i2), e2.se > e2.ce && (e2.se = e2.ce);
      }
      if (e2.se >= R ? (e2.ue, e2.ue, e2.se, n2 = e_(e2, 1, e2.se - R), e2.ce -= e2.se, e2.ue += e2.se, e2.se = 0) : (n2 = De(e2, e2.u[e2.ue]), e2.ce--, e2.ue++), n2) {
        let t3 = j(e2, false);
        if (null != t3) return t3;
      }
    }
    if (e2._e = 0, 4 == t2) {
      let t3 = j(e2, true);
      return null != t3 ? t3 : 3;
    }
    if (e2.I) {
      let t3 = j(e2, false);
      if (null != t3) return t3;
    }
    return 1;
  }
  function Wn(e2, t2) {
    let n2 = false;
    for (; ; ) {
      if (0 == e2.ce && (c_(e2), 0 == e2.ce)) {
        if (0 == t2) return 0;
        break;
      }
      if (e2.se = 0, n2 = De(e2, e2.u[e2.ue]), e2.ce--, e2.ue++, n2) {
        let t3 = j(e2, false);
        if (null != t3) return t3;
      }
    }
    if (e2._e = 0, 4 == t2) {
      let t3 = j(e2, true);
      return null != t3 ? t3 : 3;
    }
    if (e2.I) {
      let t3 = j(e2, false);
      if (null != t3) return t3;
    }
    return 1;
  }
  var ue = 852;
  var d_ = 592;
  var m_ = 594;
  var Lt = Ee.map((e2) => e2 + 1);
  var Ct = ge.subarray(0, -1).map((e2) => e2 + 3);
  var Yn = [16, 1, 73, 1, 200, 1];
  var Xn = [144, 1, 72, 1, 78, 1];
  var Ut = Se.map(qt);
  var Ht = Se.map(Vt);
  Ut.push(64, 2), Ht.push(142, 2);
  var Bt = de.slice(0, -2).map(qt);
  var Ft = de.slice(0, -2).map(Vt);
  Bt.push(...Yn), Ft.push(...Xn);
  var Pt = new w([...Ct, 258, 0, 0]);
  var Zt = new w([...Ct, 3, 0, 0]);
  var Mt = te(Bt);
  var Wt = te(Ft);
  var Yt = new w([...Lt, 0, 0]);
  var Xt = new w([...Lt, 32769, 49153]);
  var Gt = te(Ut);
  var Kt = te(Ht);
  function qt(e2, t2) {
    return t2 % 2 ? e2 : e2 + 16;
  }
  function Vt(e2, t2) {
    return t2 % 2 ? e2 : e2 + 128;
  }
  function $t(e2, t2) {
    let n2, r2 = e2._, i2 = e2.next_in_index, f = e2.next_out_index, l2 = e2.next_in, _ = e2.next_out, o2 = r2.u, a = r2.A >>> 0, u2 = r2.p >>> 0, c2 = r2.et, s = r2.tt, h = (1 << r2.nt) - 1, w2 = (1 << r2.rt) - 1, d = r2.h >>> 0, b = r2.m >>> 0, g2 = r2.v >>> 0, k = r2.it, m = f - (t2 - e2.avail_out), v = f + (e2.avail_out - 257), x = i2 + (e2.avail_in - 5), A2 = 0, p = 0, y = 0, z2 = 0;
    e: do {
      for (; u2 < 15; ) {
        if (!(i2 < l2.length)) break e;
        a += l2[i2++] << u2, u2 += 8;
      }
      n2 = c2[a & h];
      t: for (; ; ) {
        if (y = n2 >>> 16 & 255, a >>>= y, u2 -= y, y = n2 >>> 24, 0 == y) {
          _[f++] = 65535 & n2;
          break;
        }
        if (16 & y) {
          if (A2 = 65535 & n2, y &= 15, y) {
            for (; u2 < y; ) {
              if (!(i2 < l2.length)) {
                r2.ft = 16200;
                break e;
              }
              a += l2[i2++] << u2, u2 += 8;
            }
            A2 += a & (1 << y) - 1, a >>>= y, u2 -= y;
          }
          for (; u2 < 15; ) {
            if (!(i2 < l2.length)) {
              r2.ft = 16200;
              break e;
            }
            a += l2[i2++] << u2, u2 += 8;
          }
          n2 = s[a & w2];
          n: for (; ; ) {
            if (y = n2 >>> 16 & 255, a >>>= y, u2 -= y, y = n2 >>> 24, 16 & y) {
              if (p = 65535 & n2, y &= 15, y) {
                for (; u2 < y; ) {
                  if (!(i2 < l2.length)) {
                    r2.ft = 16200;
                    break e;
                  }
                  a += l2[i2++] << u2, u2 += 8;
                }
                p += a & (1 << y) - 1, a >>>= y, u2 -= y;
              }
              let t3 = A2, c3 = f - m;
              if (p > c3) {
                let n3 = p - c3;
                if (n3 > b && k) {
                  e2.msg = "invalid distance too far back", r2.ft = 16209;
                  break e;
                }
                if (0 == g2) {
                  if (z2 = d - n3, !(n3 < t3)) {
                    for (let e3 = 0; e3 < t3; ++e3) _[f++] = o2[z2++];
                    continue e;
                  }
                  for (let e3 = 0; e3 < n3; ++e3) _[f++] = o2[z2++];
                  t3 -= n3, z2 = f - p;
                } else if (g2 < n3) {
                  z2 = d + g2 - n3;
                  let e3 = n3 - g2;
                  if (!(e3 < t3)) {
                    for (let e4 = 0; e4 < t3; ++e4) _[f++] = o2[z2++];
                    continue e;
                  }
                  for (let t4 = 0; t4 < e3; ++t4) _[f++] = o2[z2++];
                  if (t3 -= e3, z2 = 0, !(g2 < t3)) {
                    for (let e4 = 0; e4 < t3; ++e4) _[f++] = o2[z2++];
                    continue e;
                  }
                  for (let e4 = 0; e4 < g2; ++e4) _[f++] = o2[z2++];
                  t3 -= g2, z2 = f - p;
                } else {
                  if (z2 = g2 - n3, !(n3 < t3)) {
                    for (let e3 = 0; e3 < t3; ++e3) _[f++] = o2[z2++];
                    continue e;
                  }
                  for (let e3 = 0; e3 < n3; ++e3) _[f++] = o2[z2++];
                  t3 -= n3, z2 = f - p;
                }
                for (; t3 > 2; ) _[f++] = _[z2++], _[f++] = _[z2++], _[f++] = _[z2++], t3 -= 3;
                t3 && (_[f++] = _[z2++], t3 > 1 && (_[f++] = _[z2++]));
              } else {
                for (z2 = f - p; t3 > 2; ) _[f++] = _[z2++], _[f++] = _[z2++], _[f++] = _[z2++], t3 -= 3;
                t3 && (_[f++] = _[z2++], t3 > 1 && (_[f++] = _[z2++]));
              }
              break;
            }
            if (64 & y) {
              e2.msg = "invalid distance code", r2.ft = 16209;
              break e;
            }
            n2 = s[(65535 & n2) + (a & (1 << y) - 1)];
            continue n;
          }
          break;
        }
        if (64 & y) {
          if (32 & y) {
            r2.ft = 16191;
            break e;
          }
          e2.msg = "invalid literal/length code", r2.ft = 16209;
          break e;
        }
        n2 = c2[(65535 & n2) + (a & (1 << y) - 1)];
        continue t;
      }
    } while (i2 < x && f < v);
    let M2 = u2 >> 3;
    i2 -= M2, u2 -= M2 << 3, a &= (1 << u2) - 1, e2.next_in_index = i2, e2.next_out_index = f, e2.avail_in = i2 < x ? x - i2 + 5 : 5 - (i2 - x), e2.avail_out = f < v ? v - f + 257 : 257 - (f - v), r2.A = a >>> 0, r2.p = u2 >>> 0;
  }
  var Gn = new L(0);
  function M_(e2, t2) {
    let n2 = Gn, r2 = t2 ? ue + m_ : ue + d_;
    return { ...$e(e2, 0), o: e2, ft: 16180, lt: false, O: 0, _t: false, ot: 0, ut: 0, ct: 0, st: 0, u: M, ht: 0, wt: 0, qe: 0, et: n2, tt: n2, nt: 0, rt: 0, dt: 0, bt: 0, gt: 0, kt: 0, vt: n2, xt: new w(320), At: new w(288), yt: new L(r2), zt: 0, it: true, Mt: 0, Rt: 0, Bt: t2 };
  }
  function Xe(e2, t2, n2) {
    return e2 << 24 | t2 << 16 | n2;
  }
  function b_(e2 = 0, t2 = 0, n2 = 0) {
    return Xe(e2, t2, n2);
  }
  function s_(e2 = 1) {
    return Xe(64, e2, 0);
  }
  function Jt(e2 = 0) {
    return Xe(96, e2, 0);
  }
  function W_(e2) {
    return ((255 & e2) << 24 | (e2 >> 8 & 255) << 16 | (e2 >> 16 & 255) << 8 | e2 >> 24 & 255) >>> 0;
  }
  var Oe = 15;
  var qn = { Bt: false, Wt: Pt, Gt: Mt, Vt: Yt, St: Gt, Ct: 20, Dt: 257, Ht: 0, jt: d_, It: false, Qt: true };
  var Vn = { Bt: true, Wt: Zt, Gt: Wt, Vt: Xt, St: Kt, Ct: 19, Dt: 256, Ht: -1, jt: m_, It: true, Qt: false };
  function Le(e2, t2, n2, r2, i2, f, l2, _) {
    let o2, a, u2, c2, s, h, d, b, g2, k, m, v, x, A2, p, y, z2, M2, R2, B2 = new w(Oe + 1), W2 = new w(Oe + 1), G2 = _ ? Vn : qn;
    for (o2 = 0; o2 <= Oe; o2++) B2[o2] = 0;
    for (a = 0; a < n2; a++) B2[t2[a]]++;
    for (s = i2.Lt, c2 = Oe; c2 >= 1 && 0 == B2[c2]; c2--) ;
    if (s > c2 && (s = c2), 0 == c2) return G2.Qt ? (p = s_(1), r2.Lt[0] = p, r2.Lt[1] = p, i2.Lt = 1, 0) : -1;
    for (u2 = 1; u2 < c2 && 0 == B2[u2]; u2++) ;
    for (s < u2 && (s = u2), b = 1, o2 = 1; o2 <= Oe; o2++) if (b <<= 1, b -= B2[o2], b < 0) return -1;
    if (b > 0 && (0 == e2 || 1 != c2)) return -1;
    for (W2[1] = 0, o2 = 1; o2 < Oe; o2++) W2[o2 + 1] = W2[o2] + B2[o2];
    for (a = 0; a < n2; a++) 0 != t2[a] && (f[W2[t2[a]]++] = a);
    switch (e2) {
      case 0:
        z2 = M2 = f, R2 = G2.Ct;
        break;
      case 1:
        z2 = G2.Wt, M2 = G2.Gt, R2 = G2.Dt;
        break;
      default:
        z2 = G2.Vt, M2 = G2.St, R2 = G2.Ht;
    }
    if (k = 0, a = 0, o2 = u2, y = l2.Lt, h = s, d = 0, x = -1, g2 = 1 << s, A2 = g2 - 1, 1 == e2 && (G2.It ? g2 >= ue : g2 > ue) || 2 == e2 && (G2.It ? g2 >= G2.jt : g2 > G2.jt)) return 1;
    for (; ; ) {
      p = jn(f, a, o2, d, e2, z2, M2, R2, G2.Bt), m = 1 << o2 - d, v = 1 << h, u2 = v;
      do {
        v -= m;
        let e3 = (k >> d) + v;
        r2.Lt[y + e3] = p;
      } while (0 != v);
      for (m = 1 << o2 - 1; k & m; ) m >>= 1;
      if (0 != m ? (k &= m - 1, k += m) : k = 0, a++, 0 == --B2[o2]) {
        if (o2 == c2) break;
        o2 = t2[f[a]];
      }
      if (o2 > s && (k & A2) != x) {
        for (0 == d && (d = s), y += 1 << h, h = o2 - d, b = 1 << h; h + d < c2 && (b -= B2[h + d], !(b <= 0)); ) h++, b <<= 1;
        if (g2 += 1 << h, 1 == e2 && (G2.It ? g2 >= ue : g2 > ue) || 2 == e2 && (G2.It ? g2 >= G2.jt : g2 > G2.jt)) return 1;
        x = k & A2, r2.Lt[l2.Lt + x] = Xe(h, s, y - l2.Lt);
      }
    }
    if (0 != k) for (p = s_(o2 - d); 0 != k; ) {
      for (0 != d && (k & A2) != x && (d = 0, o2 = s, y = l2.Lt, h = s, p = s_(o2)), r2.Lt[y + (k >> d)] = p, m = 1 << o2 - 1; k & m; ) m >>= 1;
      0 != m ? (k &= m - 1, k += m) : k = 0;
    }
    return l2.Lt += g2, i2.Lt = s, 0;
  }
  function jn(e2, t2, n2, r2, i2, f, l2, _, o2) {
    let a;
    if (o2 ? e2[t2] < _ : e2[t2] + 1 < _) a = b_(0, n2 - r2, e2[t2]);
    else if (o2 ? e2[t2] > _ : e2[t2] >= _) if (o2 && 1 == i2) {
      let i3 = e2[t2] - 257;
      a = b_(l2[i3], n2 - r2, f[i3]);
    } else {
      let i3 = o2 ? e2[t2] : e2[t2] - _;
      a = b_(l2[i3], n2 - r2, f[i3]);
    }
    else a = Jt(n2 - r2);
    return a;
  }
  var p_ = new L(0);
  var er = { Nt: true, Zt: new L(544), Jt: p_, Pt: p_ };
  var _r = { Nt: true, Zt: new L(544), Jt: p_, Pt: p_ };
  function Qt() {
    let e2 = je();
    return e2._ = M_(e2, false), e2;
  }
  function Ge(e2) {
    let t2;
    return !(e2 && (t2 = e2._, !(!t2 || t2.o != e2 || t2.Bt && (t2.ft < 16191 || t2.ft > 16209) || !t2.Bt && (t2.ft < 16180 || t2.ft > 16211))));
  }
  function tr(e2) {
    let t2;
    return Ge(e2) ? -2 : (t2 = e2._, e2.total_in = e2.total_out = t2.st = 0, e2.msg = "", t2.O && (e2.i = 1 & t2.O), t2.ft = t2.Bt ? 16191 : 16180, t2.lt = false, t2._t = false, t2.ot = -1, t2.ut = t2.Bt ? 65536 : 32768, delete t2.T, t2.A = 0, t2.p = 0, t2.et = t2.yt, t2.tt = t2.yt, t2.vt = t2.yt, t2.it = true, t2.Mt = -1, 0);
  }
  function nr(e2) {
    let t2;
    return Ge(e2) ? -2 : (t2 = e2._, t2.h = 0, t2.m = 0, t2.v = 0, tr(e2));
  }
  function rr(e2, t2) {
    let n2, r2;
    if (Ge(e2)) return -2;
    if (r2 = e2._, t2 < 0) {
      if (t2 < -16) return -2;
      n2 = 0, r2.Bt = -16 == t2, t2 = -t2;
    } else n2 = 5 + (t2 >> 4), r2.Bt = false, t2 < 48 && (t2 &= 15);
    let i2 = r2.Bt ? 16 : 15;
    return t2 && (t2 < 8 || t2 > i2) ? -2 : (r2.u.length > 0 && r2.k != t2 && (r2.u = M), r2.O = n2, r2.k = t2, nr(e2));
  }
  function en(e2, t2) {
    let n2, r2;
    if (!e2) return -2;
    e2.msg = "";
    let i2 = -16 == t2;
    return r2 = M_(e2, i2), e2._ = r2, r2.o = e2, r2.ft = i2 ? 16191 : 16180, n2 = rr(e2, t2), n2;
  }
  function ar(e2) {
    let t2 = e2.Bt ? _r : er, n2 = { Lt: 0 };
    if (t2.Nt) {
      let r2, i2, f;
      for (r2 = 0; r2 < 144; ) e2.xt[r2++] = 8;
      for (; r2 < 256; ) e2.xt[r2++] = 9;
      for (; r2 < 280; ) e2.xt[r2++] = 7;
      for (; r2 < 288; ) e2.xt[r2++] = 8;
      t2.Zt.fill(0), f = t2.Zt, t2.Jt = f, i2 = 9;
      let l2 = { Lt: f }, _ = { Lt: i2 }, o2 = { Lt: 0 };
      for (Le(1, e2.xt, 288, l2, _, e2.At, o2, e2.Bt), f = l2.Lt, i2 = _.Lt, e2.zt = o2.Lt, r2 = 0; r2 < 32; ) e2.xt[r2++] = 5;
      i2 = 5;
      let a = o2.Lt, u2 = { Lt: f }, c2 = { Lt: i2 };
      n2.Lt = a, Le(2, e2.xt, 32, u2, c2, e2.At, n2, e2.Bt), t2.Pt = f.slice(a), t2.Nt = false;
    }
    e2.et = t2.Jt, e2.nt = 9, e2.tt = t2.Pt, e2.rt = 5, e2.zt = n2.Lt;
  }
  function ir(e2, t2, n2) {
    let r2 = e2._;
    if (!(r2.u && 0 != r2.u.length || (r2.u = new g(1 << r2.k), r2.u))) return 1;
    if (0 == r2.h && (r2.h = 1 << r2.k, r2.v = 0, r2.m = 0), n2 >= r2.h) W(r2.u, 0, t2, t2.length - r2.h, r2.h), r2.v = 0, r2.m = r2.h;
    else {
      let e3 = r2.h - r2.v;
      e3 > n2 && (e3 = n2), W(r2.u, r2.v, t2, t2.length - n2, e3), (n2 -= e3) ? (W(r2.u, 0, t2, t2.length - n2, n2), r2.v = n2, r2.m = r2.h) : (r2.v += e3, r2.v == r2.h && (r2.v = 0), r2.m < r2.h && (r2.m += e3));
    }
    return 0;
  }
  var S_ = class extends C {
    constructor() {
      super("Need more input");
    }
  };
  function _n(e2, t2) {
    let n2, r2, i2, f, l2, _, o2, a, u2, c2, s, h, w2, d, b, k, m, v = new g(4);
    if (Ge(e2) || !e2.next_out || !e2.next_in && 0 != e2.avail_in) return -2;
    _ = 0, a = 0, o2 = 0, u2 = 0, r2 = M, i2 = 0, f = M, l2 = 0, n2 = e2._, 16191 == n2.ft && (n2.ft = 16192), z2(), c2 = _, s = o2, m = 0;
    try {
      for (; ; ) switch (n2.ft) {
        case 16180:
          if (0 == n2.O) {
            n2.ft = 16192;
            break;
          }
          if (S(16), 2 & n2.O && 35615 == a) {
            0 == n2.k && (n2.k = 15), n2.ct = G(0), n2.ct = p(n2.ct, a), B2(), n2.ft = 16181;
            break;
          }
          if (n2.T && (n2.T.Ot = -1), !(1 & n2.O) || ((C2(8) << 8) + (a >> 8)) % 31) {
            e2.msg = "incorrect header check", n2.ft = 16209;
            break;
          }
          if (8 != C2(4)) {
            e2.msg = "unknown compression method", n2.ft = 16209;
            break;
          }
          if (D(4), k = C2(4) + 8, 0 == n2.k && (n2.k = k), k > 15 || k > n2.k) {
            e2.msg = "invalid window size", n2.ft = 16209;
            break;
          }
          n2.ut = 1 << k, n2.ot = 0, e2.i = n2.ct = se(0), n2.ft = 512 & a ? 16189 : 16191, B2();
          break;
        case 16181:
          if (S(16), n2.ot = a, 8 != (255 & n2.ot)) {
            e2.msg = "unknown compression method", n2.ft = 16209;
            break;
          }
          if (57344 & n2.ot) {
            e2.msg = "unknown header flags set", n2.ft = 16209;
            break;
          }
          n2.T && (n2.T.Ee = a >> 8 & 1), 512 & n2.ot && 4 & n2.O && (n2.ct = p(n2.ct, a)), B2(), n2.ft = 16182;
        case 16182:
          S(32), n2.T && (n2.T.Ye = a), 512 & n2.ot && 4 & n2.O && (n2.ct = y(n2.ct, a)), B2(), n2.ft = 16183;
        case 16183:
          S(16), n2.T && (n2.T.Tt = 255 & a, n2.T.$e = a >> 8), 512 & n2.ot && 4 & n2.O && (n2.ct = p(n2.ct, a)), B2(), n2.ft = 16184;
        case 16184:
          1024 & n2.ot ? (S(16), n2.ht = a, n2.T && (n2.T.Ke = a), 512 & n2.ot && 4 & n2.O && (n2.ct = p(n2.ct, a)), B2()) : n2.T && (n2.T.qe = M), n2.ft = 16185;
        case 16185:
          if (1024 & n2.ot && (h = n2.ht, h > _ && (h = _), h && (n2.T && n2.T.qe && n2.T.Ut && (k = n2.T.Ke - n2.ht) < n2.T.Ut && W(n2.T.qe, k, r2, i2, h), 512 & n2.ot && 4 & n2.O && (n2.ct = G(n2.ct, r2.subarray(i2, i2 + h), h)), _ -= h, i2 += h, n2.ht -= h), n2.ht)) return x();
          n2.ht = 0, n2.ft = 16186;
        case 16186:
          if (2048 & n2.ot) {
            if (0 == _) return x();
            h = 0;
            do {
              k = r2[i2 + h++], n2.T && n2.T.Et && n2.ht < n2.T.Et && (n2.T.Xe[n2.ht++] = k);
            } while (k && h < _);
            if (512 & n2.ot && 4 & n2.O && (n2.ct = G(n2.ct, r2.subarray(i2, i2 + h), h)), _ -= h, i2 += h, k) return x();
          } else n2.T && (n2.T.Xe = M);
          n2.ht = 0, n2.ft = 16187;
        case 16187:
          if (4096 & n2.ot) {
            if (0 == _) return x();
            h = 0;
            do {
              k = r2[i2 + h++], n2.T && n2.T.qt && n2.ht < n2.T.qt && (n2.T.Fe[n2.ht++] = k);
            } while (k && h < _);
            if (512 & n2.ot && 4 & n2.O && (n2.ct = G(n2.ct, r2.subarray(i2, i2 + h), h)), _ -= h, i2 += h, k) return x();
          } else n2.T && (n2.T.Fe = M);
          n2.ft = 16188;
        case 16188:
          if (512 & n2.ot) {
            if (S(16), 4 & n2.O && a != (65535 & n2.ct)) {
              e2.msg = "header crc mismatch", n2.ft = 16209;
              break;
            }
            B2();
          }
          n2.T && (n2.T.Ue = n2.ot >> 9 & 1, n2.T.Ot = 1), e2.i = n2.ct = G(0), n2.ft = 16191;
          break;
        case 16189:
          S(32), e2.i = n2.ct = W_(a), B2(), n2.ft = 16190;
        case 16190:
          if (!n2._t) return R2(), 2;
          e2.i = n2.ct = se(0), n2.ft = 16191;
        case 16191:
          if (5 == t2 || 6 == t2) return x();
        case 16192:
          if (n2.lt) {
            H2(), n2.ft = 16206;
            break;
          }
          switch (S(3), n2.lt = !!C2(1), D(1), C2(2)) {
            case 0:
              n2.ft = 16193;
              break;
            case 1:
              if (ar(n2), n2.ft = 16199, 6 == t2) return D(2), x();
              break;
            case 2:
              n2.ft = 16196;
              break;
            case 3:
              e2.msg = "invalid block type", n2.ft = 16209;
          }
          D(2);
          break;
        case 16193:
          if (H2(), S(32), (65535 & a) != (a >>> 16 ^ 65535)) {
            e2.msg = "invalid stored block lengths", n2.ft = 16209;
            break;
          }
          if (n2.ht = 65535 & a, B2(), n2.ft = 16194, 6 == t2) return x();
        case 16194:
          n2.ft = 16195;
        case 16195:
          if (h = n2.ht, h) {
            if (h > _ && (h = _), h > o2 && (h = o2), 0 == h) return x();
            W(f, l2, r2, i2, h), _ -= h, i2 += h, o2 -= h, l2 += h, n2.ht -= h;
            break;
          }
          n2.ft = 16191;
          break;
        case 16196:
          if (S(14), n2.bt = C2(5) + 257, D(5), n2.gt = C2(5) + 1, D(5), n2.dt = C2(4) + 4, D(4), n2.bt > 286 || !n2.Bt && n2.gt > 30) {
            e2.msg = n2.Bt ? "too many length" : "too many length or distance symbols", n2.ft = 16209;
            break;
          }
          n2.kt = 0, n2.ft = 16197;
        case 16197:
          for (; n2.kt < n2.dt; ) S(3), n2.xt[pe[n2.kt++]] = C2(3), D(3);
          for (; n2.kt < 19; ) n2.xt[pe[n2.kt++]] = 0;
          n2.vt = n2.yt, n2.et = n2.tt = n2.vt, n2.nt = 7;
          let c3 = { Lt: n2.vt }, g2 = { Lt: n2.nt }, v2 = { Lt: 0 };
          if (m = Le(0, n2.xt, 19, c3, g2, n2.At, v2, n2.Bt), n2.vt = c3.Lt, n2.nt = g2.Lt, m) {
            e2.msg = "invalid code lengths set", n2.ft = 16209;
            break;
          }
          n2.kt = 0, n2.ft = 16198;
        case 16198:
          for (; n2.kt < n2.bt + n2.gt; ) {
            for (; d = n2.et[C2(n2.nt)], !((d >>> 16 & 255) <= u2); ) V2();
            if ((65535 & d) < 16) D(d >>> 16 & 255), n2.xt[n2.kt++] = 65535 & d;
            else {
              if (16 == (65535 & d)) {
                if (S(2 + (d >>> 16 & 255)), D(d >>> 16 & 255), 0 == n2.kt) {
                  e2.msg = "invalid bit length repeat", n2.ft = 16209;
                  break;
                }
                k = n2.xt[n2.kt - 1], h = 3 + C2(2), D(2);
              } else 17 == (65535 & d) ? (S(3 + (d >>> 16 & 255)), D(d >>> 16 & 255), k = 0, h = 3 + C2(3), D(3)) : (S(7 + (d >>> 16 & 255)), D(d >>> 16 & 255), k = 0, h = 11 + C2(7), D(7));
              if (n2.kt + h > n2.bt + n2.gt) {
                e2.msg = "invalid bit length repeat", n2.ft = 16209;
                break;
              }
              for (; h--; ) n2.xt[n2.kt++] = k;
            }
          }
          if (16209 == n2.ft) break;
          if (0 == n2.xt[256]) {
            e2.msg = "invalid code -- missing end-of-block", n2.ft = 16209;
            break;
          }
          n2.vt = n2.yt, n2.nt = 9;
          let j2 = { Lt: n2.vt }, I = { Lt: n2.nt }, Q2 = { Lt: 0 };
          m = Le(1, n2.xt, n2.bt, j2, I, n2.At, Q2, n2.Bt), n2.vt = j2.Lt, n2.nt = I.Lt;
          let L2 = Q2.Lt;
          if (n2.et = n2.vt.slice(0, L2), m) {
            e2.msg = "invalid literal/lengths set", n2.ft = 16209;
            break;
          }
          n2.rt = 6;
          let N = n2.xt.subarray(n2.bt, n2.bt + n2.gt), Z2 = { Lt: n2.vt }, J2 = { Lt: n2.rt }, P = { Lt: L2 };
          if (m = Le(2, N, n2.gt, Z2, J2, n2.At, P, n2.Bt), n2.vt = Z2.Lt, n2.rt = J2.Lt, n2.tt = n2.vt.slice(L2), m) {
            e2.msg = "invalid distances set", n2.ft = 16209;
            break;
          }
          if (n2.ft = 16199, 6 == t2) return x();
        case 16199:
          n2.ft = 16200;
        case 16200:
          if (!n2.Bt && _ >= 6 && o2 >= 258) {
            R2(), $t(e2, s), z2(), 16191 == n2.ft && (n2.Mt = -1);
            break;
          }
          for (n2.Mt = 0; d = n2.et[C2(n2.nt)], !((d >>> 16 & 255) <= u2); ) V2();
          if (d >>> 24 && !(d >>> 24 & 240)) {
            for (b = d; d = n2.et[(65535 & b) + (C2((b >>> 16 & 255) + (b >>> 24)) >> (b >>> 16 & 255))], !((b >>> 16 & 255) + (d >>> 16 & 255) <= u2); ) V2();
            D(b >>> 16 & 255), n2.Mt += b >>> 16 & 255;
          }
          if (D(d >>> 16 & 255), n2.Mt += d >>> 16 & 255, n2.ht = 65535 & d, !(d >>> 24)) {
            n2.ft = 16205;
            break;
          }
          if (d >>> 24 & 32) {
            n2.Mt = -1, n2.ft = 16191;
            break;
          }
          if (d >>> 24 & 64) {
            e2.msg = "invalid literal/length code", n2.ft = 16209;
            break;
          }
          n2.qe = d >>> 24 & (n2.Bt ? 31 : 15), n2.ft = 16201;
        case 16201:
          n2.qe && (S(n2.qe), n2.ht += C2(n2.qe), D(n2.qe), n2.Mt += n2.qe), n2.Rt = n2.ht, n2.ft = 16202;
        case 16202:
          for (; d = n2.tt[C2(n2.rt)], !((d >>> 16 & 255) <= u2); ) V2();
          if (!(d >>> 24 & 240)) {
            for (b = d; d = n2.tt[(65535 & b) + (C2((b >>> 16 & 255) + (b >>> 24)) >> (b >>> 16 & 255))], !((b >>> 16 & 255) + (d >>> 16 & 255) <= u2); ) V2();
            D(b >>> 16 & 255), n2.Mt += b >>> 16 & 255;
          }
          if (D(d >>> 16 & 255), n2.Mt += d >>> 16 & 255, d >>> 24 & 64) {
            e2.msg = "invalid distance code", n2.ft = 16209;
            break;
          }
          n2.wt = 65535 & d, n2.qe = d >>> 24 & 15, n2.ft = 16203;
        case 16203:
          n2.qe && (S(n2.qe), n2.wt += C2(n2.qe), D(n2.qe), n2.Mt += n2.qe), n2.ft = 16204;
        case 16204:
          if (0 == o2) return x();
          if (h = s - o2, n2.wt > h) {
            if (h = n2.wt - h, h > n2.m && n2.it) {
              e2.msg = "invalid distance too far back", n2.ft = 16209;
              break;
            }
            h > n2.v ? (h -= n2.v, w2 = n2.h - h) : w2 = n2.v - h, h > n2.ht && (h = n2.ht), h > o2 && (h = o2);
            for (let e3 = 0; e3 < h; ++e3) f[l2] = 255 & n2.u[w2], ++l2, ++w2;
          } else {
            w2 = l2 - n2.wt, h = n2.ht, h > o2 && (h = o2);
            for (let e3 = 0; e3 < h; ++e3) f[l2] = f[w2], ++l2, ++w2;
          }
          h > o2 && (h = o2), o2 -= h, n2.ht -= h, 0 == n2.ht && (n2.ft = 16200);
          break;
        case 16205:
          if (0 == o2) return x();
          f[l2++] = n2.ht, o2--, n2.ft = 16200;
          break;
        case 16206:
          if (n2.O) {
            if (S(32), s -= o2, e2.total_out += s, n2.st += s, 4 & n2.O && s) {
              let t3 = f.subarray(l2 - s, l2);
              e2.i = n2.ct = A2(n2.ct, t3, s);
            }
            if (s = o2, 4 & n2.O && (n2.ot ? a : W_(a) >>> 0) != n2.ct) {
              e2.msg = "incorrect data check", n2.ft = 16209;
              break;
            }
            B2();
          }
          n2.ft = 16207;
        case 16207:
          if (n2.O && n2.ot) {
            if (S(32), 4 & n2.O && a != (4294967295 & n2.st)) {
              e2.msg = "incorrect length check", n2.ft = 16209;
              break;
            }
            B2();
          }
          n2.ft = 16208;
        case 16208:
          return m = 1, x();
        case 16209:
          return m = -3, x();
        case 16210:
          return -4;
        default:
          return -2;
      }
    } catch (e3) {
      if (e3 instanceof S_) return x();
      throw e3;
    }
    function x() {
      if (R2(), n2.h || s != e2.avail_out && n2.ft < 16209 && ((n2.Bt ? n2.ft < 16208 : n2.ft < 16206) || 4 != t2)) {
        let t3 = s - e2.avail_out;
        if (ir(e2, e2.next_out.subarray(e2.next_out_index - t3, e2.next_out_index), t3)) return n2.ft = 16210, -4;
      }
      return c2 -= e2.avail_in, s -= e2.avail_out, e2.total_in += c2, e2.total_out += s, n2.st += s, 4 & n2.O && s && (e2.i = n2.ct = A2(n2.ct, e2.next_out.subarray(e2.next_out_index - s, e2.next_out_index), s)), e2.t = n2.p + (n2.lt ? 64 : 0) + (16191 == n2.ft ? 128 : 0) + (16199 == n2.ft || 16194 == n2.ft ? 256 : 0), (0 == c2 && 0 == s && 0 == m || 4 == t2 && 0 == m) && (m = -5), m;
    }
    function A2(e3, t3, r3) {
      return n2.ot ? G(e3, t3, r3) : se(e3, t3, r3);
    }
    function p(e3, t3) {
      return v[0] = 255 & t3, v[1] = t3 >>> 8 & 255, G(e3, v, 2) >>> 0;
    }
    function y(e3, t3) {
      return v[0] = 255 & t3, v[1] = t3 >>> 8 & 255, v[2] = t3 >>> 16 & 255, v[3] = t3 >>> 24 & 255, G(e3, v, 4) >>> 0;
    }
    function z2() {
      f = e2.next_out, l2 = e2.next_out_index, o2 = e2.avail_out, r2 = e2.next_in, i2 = e2.next_in_index, _ = e2.avail_in, a = n2.A, u2 = n2.p;
    }
    function R2() {
      e2.next_out = f, e2.next_out_index = l2, e2.avail_out = o2, e2.next_in = r2, e2.next_in_index = i2, e2.avail_in = _, n2.A = a, n2.p = u2;
    }
    function B2() {
      a = 0, u2 = 0;
    }
    function V2() {
      if (0 == _) throw new S_();
      _--, a += (255 & r2[i2]) << u2, i2++, a >>>= 0, u2 += 8;
    }
    function S(e3) {
      for (; u2 < e3; ) V2();
    }
    function C2(e3) {
      return a & (1 << e3) - 1;
    }
    function D(e3) {
      a >>>= e3, u2 -= e3;
    }
    function H2() {
      a >>>= 7 & u2, u2 -= 7 & u2;
    }
  }
  function tn(e2) {
    return Ge(e2) ? -2 : 0;
  }
  var Y_ = 65536;
  var or = 32768;
  var fr = 1048576;
  var nn = "trailing data after the end of the stream";
  var X_ = class {
    constructor(e2 = 16, t2 = Y_) {
      this.Xt = [], this.Ft = e2;
      for (let n2 = 0; n2 < H.min(e2, 4); n2++) this.Xt.push(new g(t2));
    }
    acquire(e2 = Y_) {
      for (let t2 = this.Xt.length - 1; t2 >= 0; t2--) {
        let n2 = this.Xt[t2];
        if (n2.length >= e2) return this.Xt.splice(t2, 1), n2;
      }
      return new g(e2);
    }
    release(e2) {
      this.Xt.length < this.Ft && this.Xt.push(e2);
    }
  };
  function rn(e2) {
    let t2, n2, r2, i2 = new X_(32, Y_), f = null, l2 = null, _ = false;
    return { readable: new ReadableStream({ start(e3) {
      t2 = e3;
    }, pull() {
      s();
    }, cancel(e3) {
      n2.error(e3), c2(e3);
    } }, { highWaterMark: fr, size: (e3) => e3.Yt.length }), writable: new WritableStream({ start(e3) {
      n2 = e3;
      let { signal: t3 } = e3;
      t3 && t3.addEventListener("abort", () => c2(t3.reason));
    }, async write(e3) {
      try {
        await (async function(e4) {
          f || (f = o2());
          let t3 = f.o;
          if (f.$t) {
            if (e4.length) throw new C(nn);
            return;
          }
          let n3 = 0;
          for (; n3 < e4.length; ) {
            let i3 = H.min(e4.length - n3, or);
            for (t3.next_in = e4.subarray(n3, n3 + i3), t3.next_in_index = 0, t3.avail_in = i3; t3.avail_in > 0; ) {
              if (await u2(), _) throw r2;
              let e5 = a(t3, 0);
              if (1 == e5) {
                f.$t = true;
                break;
              }
              if (0 != e5) throw new C("process error: " + e5);
            }
            if (f.$t) {
              if (t3.avail_in > 0 || n3 + i3 < e4.length) throw new C(nn);
              break;
            }
            n3 += i3;
          }
        })(e3);
      } catch (e4) {
        throw t2.error(e4), e4;
      }
    }, async close() {
      if (!_) {
        try {
          await (async function() {
            if (f && f.$t) return;
            f || (f = o2());
            let t3 = f.o;
            for (; ; ) {
              if (await u2(), _) throw r2;
              let e3 = a(t3, 4);
              if (1 == e3) break;
              if (0 != e3) throw new C("finalization error: " + e3);
            }
            let n3 = e2.Kt(t3);
            if (0 != n3 && 0 != n3) throw new C("end failed: " + n3);
          })();
        } catch (e3) {
          throw t2.error(e3), e3;
        }
        t2.close();
      }
    }, abort(e3) {
      t2.error(e3);
    } }) };
    function o2() {
      let t3 = e2.en(), n3 = e2.tn(t3);
      if (0 != n3 && 0 != n3) throw new C("init failed: " + n3);
      return { o: t3 };
    }
    function a(n3, r3) {
      let f2 = i2.acquire(), l3 = false;
      try {
        n3.next_out = f2, n3.next_out_index = 0, n3.avail_out = f2.length;
        let _2 = e2.nn(n3, r3), o3 = f2.length - n3.avail_out;
        return o3 > 0 && (l3 = true, t2.enqueue((function(e3, t3) {
          let n4 = false;
          return { Yt: e3.subarray(0, t3), release: () => {
            n4 || (n4 = true, i2.release(e3));
          } };
        })(f2, o3))), _2;
      } finally {
        l3 || i2.release(f2);
      }
    }
    async function u2() {
      for (; t2.desiredSize <= 0 && !_; ) await new Promise((e3) => l2 = e3);
    }
    function c2(e3) {
      _ = true, r2 = e3, s();
    }
    function s() {
      if (l2) {
        let e3 = l2;
        l2 = null, e3();
      }
    }
  }
  function an() {
    return new Z({ start() {
    }, transform(e2, t2) {
      try {
        t2.enqueue(e2.Yt.slice(0));
      } finally {
        e2.release();
      }
    }, flush() {
    } });
  }
  var lr = /* @__PURE__ */ new Map([["deflate", 15], ["gzip", 31], ["deflate-raw", -15]]);
  var ur = /* @__PURE__ */ new Map([["deflate", 15], ["gzip", 31], ["deflate-raw", -15], ["deflate64-raw", -16]]);
  function on(e2, t2) {
    let n2 = e2.get(t2);
    if (void 0 === n2) throw new TypeError(`Unsupported format: ${t2}`);
    return n2;
  }
  function cr(e2 = "deflate", t2) {
    let n2 = on(lr, e2), r2 = t2 && "number" == typeof t2.level ? t2.level : -1;
    return rn({ en: () => vt(), tn: (e3) => kt(e3, r2, 8, n2, 8, 0), nn: Nt, Kt: Z_ });
  }
  function dr(e2 = "deflate") {
    let t2 = on(ur, e2);
    return rn({ en: () => Qt(), tn: (e3) => en(e3, t2), nn: _n, Kt: tn });
  }
  var E_ = class {
    constructor(e2 = "deflate", t2) {
      let n2 = cr(e2, t2);
      this.writable = n2.writable, this.readable = n2.readable.pipeThrough(an());
    }
  };
  var g_ = class {
    constructor(e2 = "deflate") {
      let t2 = dr(e2);
      this.writable = t2.writable, this.readable = t2.readable.pipeThrough(an());
    }
  };

  // node_modules/@zip.js/zip.js/lib/zip-module-native.js
  init_codec_pool();
  setDefaultConfiguration({
    workerURI: "./core/web-worker-native.js",
    wasmURI: null,
    CompressionStreamFallback: E_,
    DecompressionStreamFallback: g_
  });

  // node_modules/@zip.js/zip.js/lib/core/zip-fs.js
  init_define_AOS_BUNDLED_IMAGES();
  init_io();
  init_zip_reader();
  init_zip_entry();
  init_options();
  init_configuration();
  init_codec_worker();
  init_constants();
  init_array();
  init_compatible_streams();
  init_error();
  var EMPTY_RAW_PASSWORD = new Uint8Array(0);

  // node_modules/@zip.js/zip.js/lib/core/util/mime-type.js
  init_define_AOS_BUNDLED_IMAGES();

  // node_modules/@zip.js/zip.js/lib/core/util/mime-type-data.js
  init_define_AOS_BUNDLED_IMAGES();

  // node_modules/@zip.js/zip.js/lib/zip-fs-native.js
  Y(setDefaultConfiguration);

  // ../../windows_app_opener/webos.mjs
  init_define_AOS_BUNDLED_IMAGES();
  function installWebOS(info, listing, allowFiles) {
    "use strict";
    Object.freeze(info.permissions);
    Object.freeze(info);
    const appRoot = "/apps/" + info.id;
    const prefix = "webos-v1:" + info.id + ":";
    const enc = new TextEncoder(), dec = new TextDecoder();
    const watchers = /* @__PURE__ */ new Set();
    const inside = (base, path) => base === path || path.startsWith(base + "/");
    const key = (path) => prefix + path;
    function OsError(code, message) {
      return Object.assign(new Error(message), { name: "OsError", code });
    }
    const missing2 = () => OsError("ENOENT", "No such file or directory");
    const denied = () => OsError("EACCES", "This path is outside the app's private workspace.");
    function normalize2(path) {
      if (typeof path !== "string" || !path.startsWith("/") || path.length > 2048 || /[\\\0]/.test(path) || path.split("/").includes("..")) throw denied();
      return "/" + path.split("/").filter((p) => p && p !== ".").join("/");
    }
    const readable = [info.dataDir, appRoot], writable = [info.dataDir];
    for (const p of info.permissions) {
      const match = /^fs\.(read|write):(\/.*)$/.exec(p);
      if (!match) continue;
      const root = normalize2(match[2]);
      if (!inside("/home/user", root) && !inside("/tmp", root)) continue;
      readable.push(root);
      if (match[1] === "write") writable.push(root);
    }
    function checked(path, write = false) {
      path = normalize2(path);
      if (!(write ? writable : readable).some((base) => inside(base, path))) throw denied();
      return path;
    }
    const builtins = new Map(readable.map((p) => [p, { type: "dir", size: 0 }]));
    for (const [file, size] of listing) {
      const bits = file.split("/");
      let current = appRoot;
      for (const bit of bits.slice(0, -1)) {
        current += "/" + bit;
        builtins.set(current, { type: "dir", size: 0 });
      }
      builtins.set(appRoot + "/" + file, { type: "file", size });
    }
    const parent2 = (path) => path.slice(0, path.lastIndexOf("/")) || "/";
    function meta(path) {
      const saved = localStorage.getItem(key(path));
      if (saved === null) return builtins.get(path);
      return JSON.parse(saved);
    }
    function listPaths() {
      const paths = new Set(builtins.keys());
      for (let i2 = 0; i2 < localStorage.length; i2++) {
        const name = localStorage.key(i2);
        if (name?.startsWith(prefix)) paths.add(name.slice(prefix.length));
      }
      return [...paths];
    }
    function emit(type, path) {
      for (const w2 of watchers) {
        if (w2.path === path || parent2(path) === w2.path || w2.recursive && inside(w2.path, path)) {
          queueMicrotask(() => w2.callback({ type, path }));
        }
      }
    }
    function save(path, item) {
      if (inside(appRoot, path)) throw denied();
      try {
        localStorage.setItem(key(path), JSON.stringify({ ...item, mtime: Date.now() }));
      } catch {
        throw OsError("ENOSPC", "App storage is full.");
      }
      emit("write", path);
    }
    function ensureDir(path, recursive) {
      const item = meta(path);
      if (item?.type === "dir") return;
      if (item) throw OsError("ENOTDIR", "Expected a directory");
      if (!recursive) throw missing2();
      checked(path, true);
      ensureDir(parent2(path), true);
      save(path, { type: "dir", size: 0 });
    }
    const fs = {
      async stat(path) {
        path = checked(path);
        const item = meta(path);
        if (!item) throw missing2();
        return { name: path.split("/").pop(), path, type: item.type, size: item.size, mtime: item.mtime || 0 };
      },
      async exists(path) {
        return !!meta(checked(path));
      },
      async readdir(path) {
        path = checked(path);
        ensureDir(path, false);
        return Promise.all(listPaths().filter((p) => parent2(p) === path).sort().map((p) => fs.stat(p)));
      },
      async readFile(path) {
        path = checked(path);
        const item = meta(path);
        if (!item) throw missing2();
        if (item.type !== "file") throw OsError("EISDIR", "Expected a file");
        if (inside(appRoot, path)) {
          const url = "/" + path.slice(appRoot.length + 1).split("/").map(encodeURIComponent).join("/");
          const result = await fetch(url, { headers: { "x-webos-read": "1" } });
          if (!result.ok) throw missing2();
          return new Uint8Array(await result.arrayBuffer());
        }
        return Uint8Array.fromBase64(item.data);
      },
      async readText(path) {
        return dec.decode(await fs.readFile(path));
      },
      async readJSON(path) {
        return JSON.parse(await fs.readText(path));
      },
      async writeFile(path, value, opts = {}) {
        path = checked(path, true);
        if (value instanceof Blob) value = await value.arrayBuffer();
        const bytes = typeof value === "string" ? enc.encode(value) : ArrayBuffer.isView(value) ? new Uint8Array(value.buffer, value.byteOffset, value.byteLength) : new Uint8Array(value);
        if (bytes.byteLength > 3 * 1024 * 1024) throw OsError("ENOSPC", "File exceeds private storage limit.");
        ensureDir(parent2(path), opts.recursive);
        const item = meta(path);
        if (item?.type === "dir") throw OsError("EISDIR", "Expected a file");
        if (item && opts.overwrite === false) throw OsError("EEXIST", "File exists");
        save(path, { type: "file", size: bytes.length, data: bytes.toBase64() });
      },
      async writeJSON(path, value, opts) {
        return fs.writeFile(path, JSON.stringify(value), opts);
      },
      async mkdir(path, opts = {}) {
        path = checked(path, true);
        if (meta(path) && !opts.recursive) throw OsError("EEXIST", "Directory exists");
        if (!meta(path)) ensureDir(parent2(path), opts.recursive);
        ensureDir(path, true);
      },
      async rm(path, opts = {}) {
        path = checked(path, true);
        if (!meta(path) && !opts.force) throw missing2();
        const removed = listPaths().filter((p) => inside(path, p));
        if (!opts.recursive && removed.some((p) => p !== path)) throw OsError("ENOTEMPTY", "Directory is not empty");
        for (const p of removed) localStorage.removeItem(key(p));
        emit("remove", path);
      },
      async copy(from, to, opts = {}) {
        from = checked(from);
        to = checked(to, true);
        if (inside(from, to) || inside(to, from)) throw OsError("EINVAL", "Paths overlap");
        if ((await fs.stat(from)).type === "file") return fs.writeFile(to, await fs.readFile(from), opts);
        await fs.mkdir(to, { recursive: true });
        for (const item of await fs.readdir(from)) await fs.copy(item.path, to + "/" + item.name, opts);
      },
      async rename(from, to) {
        checked(from, true);
        await fs.copy(from, to, { overwrite: false });
        await fs.rm(from, { recursive: true });
        emit("rename", to);
      },
      watch(path, callback, opts = {}) {
        const watch = { path: checked(path), callback, recursive: opts.recursive };
        watchers.add(watch);
        return () => watchers.delete(watch);
      }
    };
    const storageRoot = info.dataDir + "/.storage";
    const locationOf = (name) => storageRoot + "/" + encodeURIComponent(String(name)) + ".json";
    const storage = {
      async get(name, fallback) {
        try {
          return await fs.readJSON(locationOf(name));
        } catch (err) {
          if (err.code === "ENOENT") return fallback;
          throw err;
        }
      },
      async set(name, value) {
        if (value === void 0) throw OsError("EINVAL", "Use remove to delete a value.");
        return fs.writeJSON(locationOf(name), value, { recursive: true });
      },
      async remove(name) {
        await fs.rm(locationOf(name), { force: true });
      },
      async clear() {
        await fs.rm(storageRoot, { recursive: true, force: true });
      },
      async keys() {
        if (!await fs.exists(storageRoot)) return [];
        return (await fs.readdir(storageRoot)).filter((f) => f.name.endsWith(".json")).map((f) => decodeURIComponent(f.name.slice(0, -5)));
      }
    };
    const win = {
      async setTitle(text) {
        document.title = String(text).slice(0, 100);
      },
      async close() {
        if (location.protocol === "aos-app:") location.replace("aos-app://" + location.host + "/.opener-close");
        else window.dispatchEvent(new Event("webosclose"));
      }
    };
    const apps2 = {
      async list() {
        if (!info.permissions.includes("apps.list")) throw denied();
        return [{ id: info.id, name: info.name, version: info.version }];
      },
      async launch() {
        throw OsError("ENOSYS", "Other WebOS apps are not installed in this window.");
      }
    };
    let lastNotice = -Infinity;
    async function notify(opts) {
      if (!info.permissions.includes("notifications")) throw denied();
      if (performance.now() - lastNotice < 1e3) return false;
      lastNotice = performance.now();
      const message = document.createElement("div");
      message.setAttribute("role", "status");
      message.textContent = (typeof opts === "string" ? opts : [opts.title, opts.body].filter(Boolean).join("\n")).slice(0, 350);
      message.style.cssText = "position:fixed;right:16px;bottom:16px;z-index:2147483647;max-width:80%;padding:12px 16px;white-space:pre-wrap;overflow-wrap:anywhere;background:#1d304a;color:white;border-radius:12px";
      document.body.append(message);
      setTimeout(() => message.remove(), 4500);
      return true;
    }
    Object.defineProperty(window, "os", { value: Object.freeze({
      app: info,
      ready: Promise.resolve(info),
      window: Object.freeze(win),
      storage: Object.freeze(storage),
      fs: allowFiles ? Object.freeze(fs) : void 0,
      apps: Object.freeze(apps2),
      notify,
      OsError
    }) });
  }
  var styles = ":root{color-scheme:dark;--bg:#101621;--bg-elev:#1b2637;--text:#edf3fc;--text-2:#c4cedc;--muted:#9baac0;--accent:#70bbff;--accent-fg:#0c2034;--border:#354254;--ok:#59dba3;--bad:#ff8289;--fill:#ffffff0e;--fill-hover:#ffffff1c;--fill-press:#ffffff2a}body{margin:0;font:14px 'Segoe UI',sans-serif;background:var(--bg);color:var(--text)}button,input,select,textarea{font:inherit;color:inherit}button{border:1px solid var(--border);background:var(--fill);border-radius:6px;padding:6px 10px;cursor:pointer}button:hover{background:var(--fill-hover)}button:active{background:var(--fill-press)}";
  function webOSPage(source2, file) {
    const { id, name, version: version2, permissions } = file.manifest;
    const info = { id, name, version: version2, dataDir: "/data/" + id, permissions: permissions.filter((p) => /^(?:fs\.(?:read|write):\/(?:home\/user|tmp)(?:\/.*)?|notifications|apps\.list)$/.test(p) || p === "network" && file.network) };
    const files2 = [...file.resources].map(([path, bytes]) => [path, bytes.length]);
    const args = JSON.stringify([info, files2, !file.store || permissions.includes("file-control")]).replaceAll("<", "\\u003c");
    const init = '<meta charset="utf-8"><style>' + styles + "</style><script>(" + installWebOS.toString() + ")(..." + args + ");<\/script>";
    const start = /^(?:\s|<!--[\s\S]*?-->|<!doctype\s+html[^>]*>|<(?:html|head)\b[^>]*>)*/i.exec(source2)[0];
    return start + init + source2.slice(start.length);
  }

  // app-icons.js
  init_define_AOS_BUNDLED_IMAGES();
  var extensions = ["svg", "svc", "png", "jpg", "jpeg", "webp", "ico", "gif"];
  var imageName = /\.(svg|svc|png|jpe?g|webp|ico|gif)$/i;
  function candidates(paths, declared) {
    const byName = new Map(paths.map((name) => [name.toLowerCase(), name]));
    const ordered = extensions.map((ext) => byName.get("icon." + ext)).filter(Boolean);
    ordered.push(...paths.filter((name) => /\/icon\.[a-z]+$/i.test(name) && imageName.test(name)));
    if (typeof declared === "string" && imageName.test(declared)) ordered.push(declared.replace(/^\.\//, ""));
    return [...new Set(ordered)];
  }
  async function packageIcon(resources, declared, mime2) {
    for (const path of candidates([...resources.keys()], declared)) {
      const bytes = resources.get(path);
      if (!bytes?.length) continue;
      const src = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(new Blob([bytes], { type: mime2(path) }));
      });
      const image = new Image();
      image.src = src;
      try {
        await image.decode();
        return src;
      } catch {
      }
    }
  }
  function folderIcons(files2) {
    const icons2 = /* @__PURE__ */ new Map();
    const folders = new Map(files2.filter((f) => f.type === "folder" && /\.app$/i.test(f.name)).map((f) => [f.id, /* @__PURE__ */ new Map()]));
    for (const f of files2) {
      if (f.type === "file" && typeof f.content === "string") folders.get(f.parent)?.set(f.name, f.content);
    }
    for (const [id, entries] of folders) {
      for (const file of candidates([...entries.keys()])) {
        const src = entries.get(file);
        const ext = file.split(".").pop().toLowerCase();
        const type = { svc: "svg+xml", svg: "svg+xml", jpg: "jpeg", ico: "x-icon" }[ext] || ext;
        const b64 = src.match(/^data:[^,]*;base64,([a-z0-9+/=\s]+)$/i);
        if (b64) icons2.set(id, "data:image/" + type + ";base64," + b64[1]);
        else if (type === "svg+xml" && /^\s*(?:<\?xml[^>]*>\s*)?<svg\b/i.test(src))
          icons2.set(id, "data:image/svg+xml," + encodeURIComponent(src));
        else if (/^data:image\/svg\+xml,/i.test(src)) icons2.set(id, src);
        else if (/^\.\/assets\/(?:icons|os)\/[^/]+$/i.test(src)) icons2.set(id, src);
        if (icons2.has(id)) break;
      }
    }
    return icons2;
  }

  // app-actions.js
  init_define_AOS_BUNDLED_IMAGES();

  // media-picker.js
  init_define_AOS_BUNDLED_IMAGES();

  // app-actions.js
  function installActions(send) {
    const notify = (message) => send({ action: "notify", message: String(message ?? "").slice(0, 400) });
    const sound = (name = "") => send({ action: "sound", name: String(name).slice(0, 100) });
    let canOpen = false;
    for (const type of ["pointerdown", "keydown", "click", "auxclick"]) {
      window.addEventListener(type, (event) => {
        if (event.isTrusted && !event.repeat) canOpen = true;
      }, true);
    }
    function open(url) {
      if (canOpen && navigator.userActivation?.isActive && url) {
        canOpen = false;
        send({ action: "link", url: String(url).trim() });
      }
      return null;
    }
    function pickMedia() {
      return new Promise((resolve, reject) => {
        if (!navigator.userActivation?.isActive) return reject(Error("Click to choose media from A-OS Files."));
        const { port1, port2 } = new MessageChannel();
        port1.onmessage = ({ data }) => {
          port1.close();
          if (data.error) reject(Error(data.error));
          else resolve(data.files);
        };
        send({ action: "pickMedia", reply: port2 }, [port2]);
      });
    }
    Object.assign(window, { notify, sound, open, pickMedia });
    const follow = (event) => {
      const link = event.target.closest?.("a[href]");
      if (!link || event.defaultPrevented || link.hasAttribute("download")) return;
      if (event.type === "auxclick" ? event.button !== 1 : !(link.getAttribute("target")?.toLowerCase() === "_blank" || event.ctrlKey || event.metaKey || event.shiftKey)) return;
      event.preventDefault();
      open(link.getAttribute("href"));
    };
    document.addEventListener("click", follow);
    document.addEventListener("auxclick", follow);
    return { notify, sound, pickMedia };
  }
  var shortName = (s) => s.toLowerCase().trim().replace(/\.(wav|mp3|ogg|m4a|aac|flac)$/, "");
  var media = [
    "CoolTone",
    "startupsound-modern",
    ...["Azure Bell", "Comet", "Echo Pulse", "Metro", "Moonline", "Signal", "Skylight", "Waveform", "Zenith"].map((n2) => "Ringtone - " + n2),
    ...["Aurora", "Blue Horizon", "Crystal Rise", "Daybreak", "Digital Bloom", "Orbit Wake", "Soft Glass", "Starlight", "Welcome Home"].map((n2) => "Startup - " + n2)
  ];
  var files = /* @__PURE__ */ new Map();
  for (const name of media) {
    const src = "./assets/media/" + name + ".wav";
    files.set(shortName(name), src);
    files.set(shortName(name.split(" - ").at(-1)), src);
  }
  for (const [id, aliases] of [
    ["notification", ["", "notification", "notify", "a-os 4 notification"]],
    ["ringtone", ["ringtone", "ring", "a-os 4 ringtone"]],
    ["error-screen", ["error", "error screen"]]
  ]) {
    const name = id === "error-screen" ? "aos-error-screen" : "aos-4-" + id;
    for (const alias of [name, ...aliases]) files.set(alias, "./assets/sounds/" + name + ".wav");
  }
  files.set("startup", files.get("startupsound-modern"));
  files.set("alarm", files.get("aurora"));

  // packages.js
  var limit = 25 * 1024 * 1024;
  var utf8 = (bytes) => new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  var mime = (name) => ({
    css: "text/css",
    js: "text/javascript",
    mjs: "text/javascript",
    svg: "image/svg+xml",
    svc: "image/svg+xml",
    png: "image/png",
    jpeg: "image/jpeg",
    jpg: "image/jpeg",
    gif: "image/gif",
    webp: "image/webp",
    ico: "image/x-icon",
    wav: "audio/wav",
    mp3: "audio/mpeg",
    mp4: "video/mp4",
    webm: "video/webm",
    html: "text/html",
    htm: "text/html",
    ttf: "font/ttf",
    woff: "font/woff",
    woff2: "font/woff2",
    json: "application/json"
  })[name.split(".").pop().toLowerCase()] || "application/octet-stream";
  function validatePath(name) {
    if (typeof name !== "string" || name.length > 512 || /[\\:\0-\x1f]/.test(name) || name.split("/").some((piece) => !piece || piece === "." || piece === "..")) throw Error("Invalid package path.");
  }
  async function unpack(file) {
    const reader = new ZipReader(new BlobReader(file), { useWebWorkers: false });
    let count = 0, remaining = limit;
    const resources = /* @__PURE__ */ new Map();
    try {
      for await (const entry of reader.getEntriesGenerator()) {
        if (++count > 512) throw Error("Too many package entries.");
        if (entry.directory) continue;
        const name = entry.filename;
        validatePath(name);
        if (entry.encrypted || entry.uncompressedSize > remaining || resources.has(name)) throw Error("Package is encrypted, too large or contains duplicate paths.");
        const bytes = new Uint8Array(entry.uncompressedSize);
        let offset = 0;
        const writer = new WritableStream({ write(part) {
          if (offset + part.length > bytes.length) throw Error("Invalid archive size.");
          bytes.set(part, offset);
          offset += part.length;
        } });
        await entry.getData(writer, { checkSignature: true, useWebWorkers: false });
        if (offset !== bytes.length) throw Error("Incomplete app package.");
        resources.set(name, bytes);
        remaining -= offset;
      }
    } finally {
      await reader.close();
    }
    if (!resources.has("manifest.json")) {
      const roots = new Set([...resources.keys()].map((path) => path.split("/")[0]));
      const prefix = [...roots][0] + "/";
      if (roots.size === 1 && [...resources.keys()].every((path) => path.startsWith(prefix)))
        return new Map([...resources].map(([name, data]) => [name.slice(prefix.length), data]));
    }
    return resources;
  }
  async function inspect(file) {
    if (!file.size || file.size > limit) throw Error("Choose a non-empty .app file up to 25 MB.");
    if (!/\.app$/i.test(file.name) || /[\\/\0]/.test(file.name)) throw Error("Choose an .app file.");
    let app;
    if (await file.slice(0, 2).text() === "PK") {
      const resources = await unpack(file);
      const raw = resources.get("manifest.json");
      if (!raw) {
        const paths = [...resources.keys()];
        const entry = paths.find((path) => /^index\.html?(?:\.app)?$/i.test(path)) || paths.find((path) => /^[^/]+\.html\.app$/i.test(path));
        if (!entry) throw Error("Include index.html, index.html.app or a WebOS manifest.json.");
        app = { entry, resources, html: utf8(resources.get(entry)) };
      } else {
        if (raw.length > 65536) throw Error("Oversized WebOS manifest.");
        const manifest = JSON.parse(utf8(raw));
        const { id, name, version: version2, entry = "index.html", permissions = [] } = manifest || {};
        validatePath(entry);
        if (typeof id !== "string" || !/^[a-z0-9][a-z0-9-]{1,31}$/.test(id) || typeof name !== "string" || !name.trim() || name.length > 40 || typeof version2 !== "string" || !/^\d{1,4}\.\d{1,4}\.\d{1,4}$/.test(version2) || !Array.isArray(permissions) || permissions.length > 20 || !permissions.every((p) => typeof p === "string" && p.length <= 300) || !resources.has(entry) || !/\.html?$/i.test(entry)) {
          throw Error("Check the WebOS manifest and HTML entry page.");
        }
        app = { manifest: { id, name, version: version2, permissions }, entry, resources, html: utf8(resources.get(entry)), declaredIcon: manifest.icon };
      }
    } else {
      const html = utf8(await file.arrayBuffer());
      if (html.includes("\0") || !/<(?:!doctype\s+html|html|head|body|main|div|section|script|canvas)\b/i.test(html)) throw Error("Choose an HTML A-OS app or a WebOS .app package.");
      app = { html };
    }
    const scanner = window.AOS_SECURITY_API;
    if (!scanner?.dangerReason) throw Error("A-OS Security is not ready. Try again.");
    const scan = (name, source2) => {
      const reason = scanner.dangerReason({ name, securityScanText: source2 }, "app");
      if (reason) throw Error("A-OS Security blocked this app. " + reason);
    };
    scan(file.name, app.html);
    if (app.resources) for (const [name, bytes] of app.resources) {
      if (/\.(?:js|mjs|css|html?|html\.app|json|svg|svc|txt)$/i.test(name)) scan(name, utf8(bytes));
    }
    if (app.resources) app.icon = await packageIcon(app.resources, app.declaredIcon, mime);
    return app;
  }
  function bootFrame(helpers, initial, urls, entry, grants, desktopLauncher) {
    const channel = new MessageChannel();
    parent.postMessage({ type: grants ? "astore-ready" : "aos-upload-ready" }, "*", [channel.port2]);
    const api = helpers((data, ports) => channel.port1.postMessage(data, ports));
    if (grants) {
      let gesture = function() {
        if (!navigator.userActivation.isActive) throw Error("Use a button to request this action.");
      };
      if (grants.includes("file-saving")) api.saveFile = (name, blob) => {
        gesture();
        if (!(blob instanceof Blob)) blob = new Blob([String(blob)], { type: "text/plain" });
        if (blob.size > 25 * 1024 * 1024) throw Error("Export too large.");
        const link = document.createElement("a");
        link.download = String(name).replace(/[^a-z0-9_. -]/ig, "_");
        if (!/\.(txt|json|csv|png|webp|jpe?g|gif|pdf)$/i.test(link.download)) link.download += ".txt";
        link.href = URL.createObjectURL(blob);
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 3e4);
      };
      if (grants.includes("pc-control")) api.fullscreen = () => {
        gesture();
        return document.documentElement.requestFullscreen();
      };
      if (grants.includes("file-control")) Object.defineProperty(api, "files", { get: () => window.os?.fs });
      if (grants.includes("app-control")) for (const action of ["openApp", "closeApp"]) {
        api[action] = (id) => {
          gesture();
          channel.port1.postMessage({ action, id: String(id) });
        };
      }
      if (desktopLauncher && grants.includes("app-control")) api.openByName = (name) => {
        gesture();
        return new Promise((resolve) => {
          const reply = new MessageChannel();
          const finish = (status) => {
            clearTimeout(timer);
            reply.port1.close();
            resolve(status);
          };
          const timer = setTimeout(() => finish("unavailable"), 3e4);
          reply.port1.onmessage = (e2) => finish(e2.data);
          channel.port1.postMessage({ action: "openByName", name: String(name) }, [reply.port2]);
        });
      };
      Object.defineProperty(window, "AOS", { value: Object.freeze(api) });
    }
    window.addEventListener("keydown", (event) => {
      if (event.isTrusted && event.ctrlKey && event.altKey && event.shiftKey && event.code === "KeyR") {
        event.preventDefault();
        event.stopImmediatePropagation();
        if (!event.repeat) channel.port1.postMessage({ runner: true });
      }
    }, true);
    const saved = new Map(initial);
    function update(next) {
      const pairs = [...next];
      if (JSON.stringify(pairs).length > 45e5) throw new DOMException("App storage is full", "QuotaExceededError");
      saved.clear();
      for (const [k, v] of pairs) saved.set(k, v);
      channel.port1.postMessage({ data: pairs });
    }
    const storage = {
      get length() {
        return saved.size;
      },
      getItem(k) {
        return saved.get(String(k)) ?? null;
      },
      key(n2) {
        return [...saved.keys()][n2] ?? null;
      },
      setItem(k, v) {
        update(new Map(saved).set(String(k), String(v)));
      },
      removeItem(k) {
        const next = new Map(saved);
        next.delete(String(k));
        update(next);
      },
      clear() {
        update(/* @__PURE__ */ new Map());
      }
    };
    Object.defineProperty(window, "localStorage", { value: storage });
    window.addEventListener("webosclose", () => channel.port1.postMessage({ close: true }));
    const assets = new Map(urls);
    const original = window.fetch.bind(window);
    window.fetch = (input, opts) => {
      if (typeof input === "string" && !/^[a-z]+:/i.test(input)) {
        const url = new URL(input, "https://bundle.invalid/" + entry);
        const asset = assets.get(decodeURIComponent(url.pathname.slice(1)));
        if (url.hostname === "bundle.invalid" && asset) return original(asset);
      }
      return original(input, opts);
    };
  }
  function resolvePath(path, base) {
    if (!path || /^(?:#|\/\/|[a-z]+:)/i.test(path)) return null;
    try {
      return decodeURIComponent(new URL(path, "https://bundle.invalid/" + base).pathname.slice(1));
    } catch {
      return null;
    }
  }
  function openPackagePage(resources, entry, target, attach) {
    const path = resolvePath(target, entry);
    if (!resources?.has(path) || !/\.html?$/i.test(path)) return;
    window.AOS_STORE_PLATFORM?.openPage(path, (frame) => attach(frame, path));
  }
  function linkedPage(app, urls) {
    const template = document.createElement("template");
    template.innerHTML = app.html;
    const css = (value, name) => value.replace(/url\(\s*(['"]?)(.*?)\1\s*\)/gi, (match, q, path) => {
      const url = urls.get(resolvePath(path, name));
      return url ? 'url("' + url + '")' : match;
    });
    for (const element of template.content.querySelectorAll("[src],link[href],[poster]")) {
      for (const attr of ["src", "href", "poster"]) {
        const name = resolvePath(element.getAttribute(attr), app.entry);
        if (!urls.has(name)) continue;
        if (element.tagName === "LINK" && element.rel === "stylesheet") {
          const style = document.createElement("style");
          style.textContent = css(utf8(app.resources.get(name)), name);
          element.replaceWith(style);
        } else element.setAttribute(attr, urls.get(name));
      }
    }
    for (const style of template.content.querySelectorAll("style")) style.textContent = css(style.textContent, app.entry);
    const reset = app.store ? "<style>:root{color-scheme:normal}body{background:transparent;color:#151821}button,input,select,textarea{color:revert;background:revert;border:revert}" + (app.manifest.window?.transparent ? ":root,body{background:transparent!important}" : "") + "</style>" : "";
    const page = "<body>" + reset + template.innerHTML + "</body>";
    return app.manifest ? webOSPage(page, app) : page;
  }
  function makePage(app, initial) {
    const urls = /* @__PURE__ */ new Map();
    for (const [name, bytes] of app.resources || []) {
      let b64;
      if (bytes.toBase64) b64 = bytes.toBase64();
      else {
        let raw = "";
        for (let i2 = 0; i2 < bytes.length; i2 += 8192) raw += String.fromCharCode(...bytes.subarray(i2, i2 + 8192));
        b64 = btoa(raw);
      }
      urls.set(name, "data:" + mime(name) + ";base64," + b64);
    }
    const init = JSON.stringify([
      initial,
      [...urls],
      app.entry || "index.html",
      app.store ? app.manifest.permissions : null,
      !!window.AOS_CMD_RUNNER?.lookupApp
    ]).replaceAll("<", "\\u003c");
    const net = app.resources ? "" : " https:";
    const policy = "default-src 'none'; base-uri 'none'; object-src 'none'; form-action 'none'; script-src 'unsafe-inline' data:" + net + "; style-src 'unsafe-inline' data:" + net + "; img-src blob: data:; media-src blob: data:" + net + "; font-src data:" + net + "; connect-src blob: data:" + net;
    return '<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="' + policy + '"><script>(' + bootFrame.toString() + ")(" + installActions.toString() + ",..." + init + ");<\/script>" + (app.resources ? linkedPage(app, urls) : app.html);
  }

  // uploader.css
  var uploader_default = '.aos-uploader-host {\n  height:100%; width:100%; overflow:hidden; flex:1; min-height:0;\n  background:#f6f9fd; color:#102d48;\n}\n.aos-uploader-host > iframe {display:block;width:100%;height:100%;border:0;background:white}\n.system-window:has(>.aos-uploader-host) {display:flex;flex-direction:column}\n.system-window:has(>.aos-uploader-host)>header {flex:0 0 43px}\n.system-window:has(>.aos-calculator-host):not(.window-full,.aos-window-fullscreen) {\n  width:min(352px,calc(100vw - 20px)); height:min(548px,calc(100dvh - 132px));\n  min-width:min(274px,calc(100vw - 20px))!important; min-height:0!important;\n  max-width:calc(100vw - 16px)!important; max-height:calc(100dvh - 118px)!important;\n}\n.system-window:has(>.aos-calculator-host),.system-window>.aos-calculator-host,.aos-calculator-host>iframe {\n  background:transparent!important;\n}\n.system-window:has(>.aos-calculator-host)>header b {max-width:min(92px,calc(50vw - 90px));font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.system-window>.aos-calculator-host {padding:0!important;overflow:hidden!important}\n.system-window.window-full>.aos-calculator-host {backdrop-filter:blur(10px)}\nimg:is([src*="/icons/Calculator.png"],[src*="/icons/Calculator%20Gloss.png"],[src*="/icons/Calculator%20Gradient.png"],[src*="/icons/Calculator "]) {\n  clip-path:inset(5.55% 4.95% round 5%);\n}\n.system-window:not(.window-full):has(.aos-uploader-host[data-upload-id="picker"]) {\n  width:min(760px,95vw); height:min(630px,calc(100dvh - 130px)); max-width:95vw; max-height:calc(100dvh - 120px);\n}\n.upload-panel {height:100%;overflow:auto; padding:clamp(14px,4vw,38px);box-sizing:border-box}\n.upload-main {max-width:670px;margin:auto}\n.upload-main h1 {font-size:25px; font-weight:650;letter-spacing:-.7px;margin:0}\n.upload-main h2 {font-size:17px;font-weight:600;margin:24px 0 10px}\n.upload-main p,.upload-list {font-size:13px; color:#486079;margin:4px 0 14px}\n.upload-drop {margin:22px 0 12px;border-radius:22px;border:2px dashed #86bee1;background:linear-gradient(145deg,#e1f6ff,#eef1ff);display:grid;place-items:center;gap:5px;padding:26px 12px;color:#143a61}\n.upload-drop.hover {border-color:#036fa5;background:#d3f5ff}\n.upload-drop strong {font-size:17px;font-weight:600}\n.upload-drop img {width:62px;height:62px;margin-bottom:8px;filter:drop-shadow(0 6px 9px #347dd034)}\n.upload-drop span,.upload-list span {font-size:12px;color:#536883}\n.upload-main button {border:none;font:inherit;cursor:pointer;border-radius:10px;padding:7px 13px;color:#164da2;background:#e5f0ff}\n.upload-main button:hover {filter:brightness(.95)}\n.upload-main .pick-app {background:#145bc2;color:white;margin-top:10px;padding:10px 24px;font-size:14px;font-weight:600;box-shadow:0 3px 8px #145bc224}\n.upload-main button:disabled {opacity:.55}\n.upload-main .upload-status[data-error] {color:#a11a2d}\n.upload-list>div {display:flex;align-items:center;gap:10px;padding:12px;border:1px solid #dce7f1;border-radius:14px;background:#fff;margin-bottom:7px}\n.upload-list strong {flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;color:#143a61;font-weight:600}\n@media(max-width:500px){.upload-list span{display:none}.upload-list>div{flex-wrap:wrap}.upload-list strong{min-width:100%}}\n.os-app-editor{margin:auto;padding:22px;width:min(720px,94vw);border:1px solid #fff9;border-radius:22px;background:#f6faff;color:#173654;box-shadow:0 22px 90px #0c274d4d;font-family:inherit;font-size:14px;line-height:1.55}\n.os-app-editor::backdrop{background:#031b3759;backdrop-filter:blur(5px)}\n.os-app-editor header,.os-app-editor footer{display:flex;align-items:center;justify-content:space-between;gap:8px}\n.os-app-editor h2{font-size:20px;margin:0;overflow-wrap:anywhere}\n.os-app-editor p,.os-app-editor small{color:#485f78;font-size:13px}\n.os-app-editor p{margin:10px 0}\n.os-app-editor textarea{display:block;resize:vertical;width:100%;height:min(42vh,400px);padding:16px;border-radius:12px;border:1px solid #274662;background:#10253e;color:#e6f5ff;font:14px/1.55 Consolas,monospace;white-space:pre;tab-size:2}\n.os-app-editor output{display:block;color:#9d381d;min-height:30px;padding:5px 0;font-size:13px}\n.os-app-editor button{border:0;padding:9px 14px;border-radius:10px;background:#e3eef9;color:#234569;font:inherit;cursor:pointer}\n.os-app-editor button:hover{filter:brightness(.94)}\n.os-app-editor .save{background:#126bdc;color:white}\n.os-app-editor footer span{flex:1}\n.os-app-editor button:disabled{opacity:.5}\n';

  // system-files.js
  init_define_AOS_BUNDLED_IMAGES();

  // system-images.js
  init_define_AOS_BUNDLED_IMAGES();
  var inventory = define_AOS_BUNDLED_IMAGES_default;
  var missing = "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";
  var byPath = new Map(inventory.map((path) => [path.toLowerCase(), path]));
  function assetPath(src) {
    if (typeof src !== "string" || !src.includes("assets/") || /^(?:data|blob):/i.test(src)) return;
    try {
      const url = new URL(src, document.baseURI);
      const origin = window.AOS_GUEST ? new URL(document.baseURI).origin : location.origin;
      if (url.origin !== origin && url.hostname !== "a-os-desktop.jsabugueiro.chatgpt.site") return;
      const part = decodeURIComponent(url.pathname).split(/\/assets\//)[1];
      if (!part) return;
      return byPath.get(part.toLowerCase()) || (/^icons\/[^/]+\.(png|jpe?g|svg|webp|gif|ico)$/i.test(part) ? part : void 0);
    } catch {
    }
  }
  function imageFiles(defaults) {
    const found = new Set(defaults.filter((f) => f.parent === "os-images-dir").map((f) => assetPath(f.content)));
    return inventory.filter((p) => !found.has(p)).map((path) => {
      const name = path.split("/").pop(), ext = name.split(".").pop().toLowerCase();
      return {
        id: "os-picture-" + path,
        name,
        type: "file",
        parent: "os-images-dir",
        icon: path.startsWith("icons/") ? name : "Image.png",
        mime: "image/" + ({ svg: "svg+xml", jpg: "jpeg" }[ext] || ext),
        content: "./assets/" + path.slice(0, path.lastIndexOf("/") + 1) + encodeURIComponent(name)
      };
    });
  }
  function systemImages() {
    let available, virtual = /* @__PURE__ */ new Map();
    const requested = /* @__PURE__ */ new WeakMap();
    function image(src) {
      if (!available) return src;
      const path = assetPath(src);
      if (!path) return src;
      const value = available.get(path);
      return value === true ? src : value || missing;
    }
    function resolve(img, src) {
      if (assetPath(src)) requested.set(img, src);
      else requested.delete(img);
      return image(src);
    }
    const proto = HTMLImageElement.prototype;
    const descriptor = Object.getOwnPropertyDescriptor(proto, "src");
    const set = proto.setAttribute;
    Object.defineProperty(proto, "src", { ...descriptor, set(src) {
      descriptor.set.call(this, resolve(this, src));
    } });
    proto.setAttribute = function(attr, value) {
      return set.call(this, attr, attr === "src" ? resolve(this, value) : value);
    };
    function reconcile(img) {
      const src = img.getAttribute("src");
      const original = requested.get(img) || src;
      if (!original || !assetPath(original)) return;
      const resolved = resolve(img, original);
      if (resolved !== src) set.call(img, "src", resolved);
    }
    function update(files2) {
      const next = /* @__PURE__ */ new Map(), paths = /* @__PURE__ */ new Map();
      for (const file of files2) {
        if (file.type !== "file" || !/^image\//.test(file.mime)) continue;
        const path = assetPath(file.content);
        const data = /^data:image\//i.test(file.content) ? file.content : null;
        if (path && byPath.has(path.toLowerCase()) && file.name === path.split("/").pop()) next.set(path, true);
        if (data && file.parent === "os-images-dir") {
          const original = inventory.find((p) => p.endsWith("/" + file.name));
          next.set(original || "icons/" + file.name, data);
        }
        if (file.parent === "os-images-dir" && (data || path && byPath.has(path.toLowerCase())))
          paths.set(file.name.toLowerCase(), data || "./assets/" + path.split("/").map(encodeURIComponent).join("/"));
      }
      virtual = paths;
      if (available && available.size === next.size && [...next].every(([p, v]) => available.get(p) === v)) return;
      available = next;
      document.querySelectorAll("img[src]").forEach(reconcile);
    }
    function fromOS(path) {
      try {
        return virtual.get(decodeURIComponent(path).toLowerCase());
      } catch {
        return null;
      }
    }
    return { update, image, fromOS, reconcile };
  }

  // system-reset.js
  init_define_AOS_BUNDLED_IMAGES();
  function refreshedFiles(files2, defaults, programs, uploadFile) {
    const byPath2 = (f) => f.parent + "\0" + f.name.toLowerCase();
    const existing = new Map(files2.map((f) => [f.id, f]));
    const factory = /* @__PURE__ */ new Map();
    const paths = /* @__PURE__ */ new Set();
    for (const item of [...defaults, ...programs]) {
      const path = byPath2(item);
      if (paths.has(path)) continue;
      const previous = existing.get(item.id);
      const replace = item.systemApp || item.parent === "os-images-dir" || ["os-root", "os-images-dir", "os-apps-dir", "os-splash", "hello-app", "hello-app-html"].includes(item.id);
      if (previous && !replace) continue;
      const restored = { ...item };
      if (previous?.parent === "root" && item.parent === "root") {
        for (const axis of ["x", "y"]) if (previous[axis] != null) restored[axis] = previous[axis];
      }
      factory.set(item.id, restored);
      paths.add(path);
    }
    const result = [...factory.values()];
    const occupied = /* @__PURE__ */ new Set([...paths, ...files2.map(byPath2)]);
    for (const file of files2) {
      if (factory.has(file.id)) continue;
      let keep = file;
      if (paths.has(byPath2(file))) {
        const dot = file.name.lastIndexOf(".");
        const stem = dot > 0 ? file.name.slice(0, dot) : file.name, ext = dot > 0 ? file.name.slice(dot) : "";
        let index = 1;
        do {
          keep = { ...file, name: stem + " (saved " + index + ")" + ext };
          index++;
        } while (occupied.has(byPath2(keep)));
        occupied.add(byPath2(keep));
      }
      result.push(keep);
    }
    for (const shortcut of files2) {
      if (shortcut.uploadId && shortcut.id === shortcut.uploadId && !existing.has("os-upload-" + shortcut.uploadId))
        result.push(uploadFile(shortcut, result));
    }
    return result;
  }

  // system-editor.js
  init_define_AOS_BUNDLED_IMAGES();
  async function replaceEntry(file, app, html) {
    if (!app.resources) return new File([html], file.name, { type: "text/html" });
    const archive = new ZipWriter(new BlobWriter("application/zip"), { useWebWorkers: false });
    const revised = new TextEncoder().encode(html);
    for (const [path, bytes] of app.resources)
      await archive.add(path, new Uint8ArrayReader(path === app.entry ? revised : bytes));
    return new File([await archive.close()], file.name, { type: "application/zip" });
  }
  async function editApp({ file, original, parse: parse2, get, valid, uploads, notify, write }) {
    if (!file || document.querySelector(".os-app-editor")) return;
    const user = localStorage.getItem("aos-profile");
    const dialog = document.createElement("dialog");
    dialog.className = "os-app-editor";
    dialog.setAttribute("aria-labelledby", "os-editor-name");
    dialog.innerHTML = '<header><div><small>/OS/Apps</small><h2 id="os-editor-name"></h2></div><button aria-label="Close">\xD7</button></header><p></p><textarea aria-label="App source" spellcheck="false" autocapitalize="off"></textarea><output role="status"></output><footer><button class="original">Restore original</button><span></span><button class="cancel">Cancel</button><button class="save">Save changes</button></footer>';
    const field = dialog.querySelector("textarea"), status = dialog.querySelector("output");
    const save = dialog.querySelector(".save"), reset = dialog.querySelector(".original");
    const close = () => dialog.close();
    dialog.querySelector("h2").textContent = file.name;
    dialog.querySelector("header button").onclick = dialog.querySelector(".cancel").onclick = close;
    dialog.onclose = () => dialog.remove();
    reset.hidden = !original;
    reset.onclick = () => {
      field.value = original.content;
      status.textContent = "Save changes to restore this version.";
    };
    dialog.querySelector("p").textContent = original && !parse2(original)?.html ? "Edit the title, app ID or icon filename, or replace the launcher with HTML. Changes apply next time you open the app." : "Edit the HTML entry page. Images can use /OS/Images/filename. Changes apply next time you open the app.";
    document.body.append(dialog);
    dialog.showModal();
    save.disabled = field.disabled = true;
    let source2, app;
    try {
      if (file.uploadId) {
        source2 = await uploads.get(file.uploadId);
        if (!source2) throw Error("Original package unavailable. Upload it again.");
        app = await inspect(source2);
      }
      field.value = app ? app.html : file.content;
    } catch (error) {
      status.textContent = error.message;
      return;
    }
    save.disabled = field.disabled = false;
    field.focus();
    function checkCurrent() {
      const current = get(file.id);
      if (!dialog.open || !current || user !== localStorage.getItem("aos-profile") || current.content !== file.content || current.revision !== file.revision)
        throw Error("The file changed. Reopen it to edit the latest version.");
      return current;
    }
    save.onclick = async () => {
      save.disabled = true;
      try {
        const text = field.value;
        const config2 = parse2({ content: text, name: file.name });
        if (!config2 || !config2.html && (!original || !valid(config2.app))) throw Error("Enter valid HTML or a launcher with a title and an existing app ID.");
        let revision;
        if (config2.html) {
          const revised = source2 ? await replaceEntry(source2, app, text) : new File([text], file.name);
          await inspect(revised);
          if (source2) {
            checkCurrent();
            await uploads.put(file.uploadId, revised);
            revision = { revision: crypto.randomUUID(), size: revised.size };
          }
        }
        try {
          const current = checkCurrent();
          write({ ...current, ...revision || { content: text }, icon: config2.icon || current.icon });
        } catch (error) {
          if (revision) await uploads.put(file.uploadId, source2, user);
          throw error;
        }
        close();
        notify(file.name + " saved. Reopen the app to see your changes.");
      } catch (error) {
        status.textContent = error.message;
      } finally {
        save.disabled = false;
      }
    };
    dialog.addEventListener("keydown", (e2) => {
      if ((e2.ctrlKey || e2.metaKey) && e2.key.toLowerCase() === "s") {
        e2.preventDefault();
        e2.stopPropagation();
        save.click();
      }
    });
  }

  // calculator.html
  var calculator_default = '<!doctype html>\r\n<html lang="en">\r\n<head>\r\n  <meta charset="utf-8">\r\n  <meta name="viewport" content="width=device-width, initial-scale=1">\r\n  <title>Calculator</title>\r\n  <style>\r\n    :root {\r\n      color-scheme: light;\r\n      --ink: 35 45 70;\r\n      --text: #20283a;\r\n      --text-2: #68738a;\r\n      --muted: #8b95a8;\r\n      --accent: #6758e8;\r\n      --accent-fg: #fff;\r\n      --surface: rgb(255 255 255 / .94);\r\n    }\r\n\r\n    * { box-sizing: border-box; }\r\n    html, body { height: 100%; margin: 0; background: transparent; }\r\n    body {\r\n      display: grid;\r\n      place-items: center;\r\n      grid-template-columns: minmax(0,1fr);\r\n      grid-template-rows: minmax(0,1fr);\r\n      color: var(--text);\r\n      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;\r\n    }\r\n    .calc {\r\n      display: flex;\r\n      flex-direction: column;\r\n      width: min(100%, 460px);\r\n      height: min(100%, 720px);\r\n      min-height: 0;\r\n      padding: 18px;\r\n      gap: 12px;\r\n      overflow: hidden;\r\n      background: var(--surface);\r\n    }\r\n    .toolbar { display: flex; align-items: center; justify-content: space-between; }\r\n    .icons { display: flex; gap: 4px; }\r\n    .icons button {\r\n      display:grid; place-items:center; width:32px; height:32px; padding:3px;\r\n      border:0; border-radius:9px; background:transparent; cursor:pointer;\r\n    }\r\n    .icons button:hover { background:#e4e1ff; }\r\n    .icons button[aria-pressed="true"] { box-shadow:inset 0 0 0 2px var(--accent); }\r\n    .icons img { width:24px; height:24px; clip-path:inset(5.55% 4.95% round 5%); }\r\n    .mode-toggle {\r\n      border: 0;\r\n      border-radius: 999px;\r\n      padding: 9px 14px;\r\n      background: #f0efff;\r\n      color: var(--accent);\r\n      font: inherit;\r\n      font-size: 12px;\r\n      font-weight: 700;\r\n      cursor: pointer;\r\n      transition: background .18s ease, color .18s ease, transform .18s ease;\r\n    }\r\n    .mode-toggle:hover { background: #e4e1ff; }\r\n    .mode-toggle:active { transform: scale(.97); }\r\n    .calc.advanced .mode-toggle { background: var(--accent); color: #fff; }\r\n    .screen {\r\n      flex: 0 0 auto;\r\n      min-height: 112px;\r\n      padding: 14px 12px;\r\n      text-align: right;\r\n      display: flex;\r\n      flex-direction: column;\r\n      justify-content: flex-end;\r\n      overflow: hidden;\r\n      border-radius: 16px;\r\n      background: #f7f8fc;\r\n    }\r\n    .expr { min-height: 20px; font-size: 13px; color: var(--text-2); overflow-wrap:anywhere; }\r\n    .value { font-size: 46px; font-weight: 600; line-height: 1.15; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\r\n    .value.small { font-size: 30px; }\r\n    .value.tiny { font-size: min(21px,5.6vw); }\r\n    .keys { flex: 1; display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: 1fr; gap: 8px; min-height: 0; }\r\n    .keys button {\r\n      min-width: 0;\r\n      min-height: 0;\r\n      border: 0;\r\n      border-radius: 13px;\r\n      background: rgb(var(--ink) / .06);\r\n      color: var(--text);\r\n      font: inherit;\r\n      font-size: 18px;\r\n      font-weight: 550;\r\n      cursor: pointer;\r\n      transition: background .15s ease, transform .15s ease;\r\n    }\r\n    .keys button:hover { filter: brightness(.94); }\r\n    .keys button:active { transform: scale(.96); background: rgb(var(--ink) / .14); }\r\n    .keys .fn { background: #f2f3f8; color: var(--text-2); }\r\n    .keys .op { background: #eeecff; color: var(--accent); font-size: 22px; }\r\n    .keys .eq { background: var(--accent); color: var(--accent-fg); font-size: 22px; font-weight: 700; }\r\n    .keys .eq:hover { background: #5949db; }\r\n    .keys .wide { grid-column: span 4; }\r\n    .advanced-key { display: none; }\r\n    .calc.advanced .keys { gap: 6px; }\r\n    .calc.advanced .advanced-key { display: block; font-size: 15px; }\r\n    @media (min-width:461px), (min-height:721px) { .calc { border-radius:22px; } }\r\n    button:focus-visible { outline: 3px solid rgb(103 88 232 / .35); outline-offset: 2px; }\r\n\r\n    @media (max-height: 620px) {\r\n      .calc { padding: 12px; gap: 8px; }\r\n      .screen { min-height: 82px; padding:10px 12px; }\r\n      .keys { gap: 5px; }\r\n      .keys button { border-radius: 9px; }\r\n    }\r\n    @media (max-height:440px) {\r\n      .calc { padding:8px; gap:6px; }\r\n      .calc.advanced .keys { gap:3px; }\r\n      .screen { min-height:0; padding:4px 9px; }\r\n      .value { font-size:30px; }\r\n      .keys button { padding:0; font-size:16px; }\r\n      .mode-toggle { padding:6px 10px; }\r\n    }\r\n    @media (max-height:305px) {\r\n      .calc { overflow:auto; }\r\n      .keys { min-height:200px; }\r\n      .advanced .keys { min-height:260px; }\r\n    }\r\n  </style>\r\n</head>\r\n<body>\r\n  <main class="calc">\r\n    <header class="toolbar">\r\n      <div class="icons" role="group" aria-label="Calculator icon">\r\n        <button type="button" title="Classic icon" aria-label="Classic icon"><img src="/OS/Images/Calculator.png" alt=""></button>\r\n        <button type="button" title="Gloss icon" aria-label="Gloss icon"><img src="/OS/Images/Calculator%20Gloss.png" alt=""></button>\r\n        <button type="button" title="Gradient icon" aria-label="Gradient icon"><img src="/OS/Images/Calculator%20Gradient.png" alt=""></button>\r\n      </div>\r\n      <button type="button" class="mode-toggle" id="mode-toggle" aria-expanded="false">Show Advanced</button>\r\n    </header>\r\n    <div class="screen" aria-live="polite">\r\n      <div class="expr" id="expr"></div>\r\n      <div class="value" id="value">0</div>\r\n    </div>\r\n    <div class="keys">\r\n      <button data-key="sin" class="fn advanced-key">sin</button>\r\n      <button data-key="cos" class="fn advanced-key">cos</button>\r\n      <button data-key="tan" class="fn advanced-key">tan</button>\r\n      <button data-key="sqrt" class="fn advanced-key">\u221Ax</button>\r\n      <button data-key="square" class="fn advanced-key">x\xB2</button>\r\n      <button data-key="reciprocal" class="fn advanced-key">1/x</button>\r\n      <button data-key="log" class="fn advanced-key">log</button>\r\n      <button data-key="ln" class="fn advanced-key">ln</button>\r\n      <button data-key="%" class="fn">%</button>\r\n      <button data-key="Escape" class="fn">CE</button>\r\n      <button data-key="c" class="fn">C</button>\r\n      <button data-key="Backspace" class="fn" aria-label="Backspace">\u232B</button>\r\n      <button data-key="7">7</button><button data-key="8">8</button><button data-key="9">9</button>\r\n      <button data-key="/" class="op" aria-label="Divide">\xF7</button>\r\n      <button data-key="4">4</button><button data-key="5">5</button><button data-key="6">6</button>\r\n      <button data-key="*" class="op" aria-label="Multiply">\xD7</button>\r\n      <button data-key="1">1</button><button data-key="2">2</button><button data-key="3">3</button>\r\n      <button data-key="-" class="op" aria-label="Subtract">\u2212</button>\r\n      <button data-key="n" class="fn" aria-label="Plus or minus">\xB1</button>\r\n      <button data-key="0">0</button><button data-key=".">.</button>\r\n      <button data-key="+" class="op" aria-label="Add">+</button>\r\n      <button data-key="=" class="eq wide" aria-label="Equals">=</button>\r\n    </div>\r\n  </main>\r\n  <script>\r\n    const icons = document.querySelectorAll(".icons button");\r\n    function markIcon(selected) {\r\n      icons.forEach((button,index)=>button.setAttribute("aria-pressed", String(index===selected)));\r\n    }\r\n    markIcon(Number(localStorage.getItem("calculator-icon"))||0);\r\n    icons.forEach((button,index)=>button.addEventListener("click",()=>{\r\n      localStorage.setItem("calculator-icon",String(index));\r\n      markIcon(index);\r\n    }));\r\n    var $ = function (id) { return document.getElementById(id); };\r\n    var SYMBOL = { "+": "+", "-": "\u2212", "*": "\xD7", "/": "\xF7" };\r\n    var cur = "0", acc = null, op = null, fresh = true, failed = false;\r\n\r\n    function fmt(n) {\r\n      var s = String(parseFloat(n.toPrecision(12)));\r\n      return s === "-0" ? "0" : s;\r\n    }\r\n    function apply(a, b, o) {\r\n      if (o === "+") return a + b;\r\n      if (o === "-") return a - b;\r\n      if (o === "*") return a * b;\r\n      if (o === "/") return b === 0 ? NaN : a / b;\r\n      return b;\r\n    }\r\n    function render(expr) {\r\n      var v = $("value");\r\n      v.textContent = cur;\r\n      v.className = "value" + (cur.length > 14 ? " tiny" : cur.length > 9 ? " small" : "");\r\n      $("expr").textContent = expr || "";\r\n    }\r\n    function fail(message) {\r\n      cur = message || "Cannot divide by zero"; acc = null; op = null; fresh = true; failed = true;\r\n      render("");\r\n    }\r\n    function clearAll() { cur = "0"; acc = null; op = null; fresh = true; failed = false; render(""); }\r\n\r\n    function digit(d) {\r\n      if (failed) clearAll();\r\n      if (fresh) { cur = d === "." ? "0." : d; fresh = false; }\r\n      else if (d === ".") { if (cur.indexOf(".") < 0) cur += "."; }\r\n      else if (cur.replace(/[-.]/g, "").length < 15) cur = cur === "0" ? d : cur + d;\r\n      render(op ? fmt(acc) + " " + SYMBOL[op] : "");\r\n    }\r\n    function operator(o) {\r\n      if (failed) return;\r\n      var v = parseFloat(cur);\r\n      if (op && !fresh) acc = apply(acc, v, op);\r\n      else if (!op) acc = v;\r\n      if (!isFinite(acc)) return fail();\r\n      op = o; fresh = true; cur = fmt(acc);\r\n      render(cur + " " + SYMBOL[o]);\r\n    }\r\n    function equals() {\r\n      if (failed || op === null) return;\r\n      var v = parseFloat(cur), r = apply(acc, v, op);\r\n      var expr = fmt(acc) + " " + SYMBOL[op] + " " + fmt(v) + " =";\r\n      if (!isFinite(r)) return fail();\r\n      cur = fmt(r); acc = null; op = null; fresh = true;\r\n      render(expr);\r\n    }\r\n    function percent() { if (failed) return; cur = fmt(parseFloat(cur) / 100); fresh = true; render(""); }\r\n    function negate() { if (failed || cur === "0") return; cur = cur[0] === "-" ? cur.slice(1) : "-" + cur; render(op ? fmt(acc) + " " + SYMBOL[op] : ""); }\r\n    function backspace() {\r\n      if (failed) return clearAll();\r\n      if (fresh) return;\r\n      cur = cur.length > 1 && !(cur.length === 2 && cur[0] === "-") ? cur.slice(0, -1) : "0";\r\n      render(op ? fmt(acc) + " " + SYMBOL[op] : "");\r\n    }\r\n    function scientific(key) {\r\n      if (failed) return false;\r\n      var n = parseFloat(cur), result;\r\n      if (key === "sin") result = Math.sin(n);\r\n      else if (key === "cos") result = Math.cos(n);\r\n      else if (key === "tan") result = Math.tan(n);\r\n      else if (key === "sqrt") result = n < 0 ? NaN : Math.sqrt(n);\r\n      else if (key === "square") result = n * n;\r\n      else if (key === "reciprocal") result = n === 0 ? NaN : 1 / n;\r\n      else if (key === "log") result = n <= 0 ? NaN : Math.log10(n);\r\n      else if (key === "ln") result = n <= 0 ? NaN : Math.log(n);\r\n      else return false;\r\n      if (!isFinite(result)) return fail(key === "reciprocal" && n === 0 ? undefined : "Error");\r\n      cur = fmt(result);\r\n      fresh = true;\r\n      render(op ? fmt(acc) + " " + SYMBOL[op] : "");\r\n      return true;\r\n    }\r\n    function press(key) {\r\n      if (/^[0-9.]$/.test(key)) digit(key);\r\n      else if (key === "+" || key === "-" || key === "*" || key === "/") operator(key);\r\n      else if (key === "=" || key === "Enter") equals();\r\n      else if (key === "%") percent();\r\n      else if (key === "n") negate();\r\n      else if (key === "Backspace") backspace();\r\n      else if (key === "Escape") { if (failed) clearAll(); else { cur = "0"; fresh = true; render(op ? fmt(acc) + " " + SYMBOL[op] : ""); } }\r\n      else if (key === "c" || key === "C") clearAll();\r\n      else if (scientific(key)) { /* handled by scientific() */ }\r\n      else return false;\r\n      return true;\r\n    }\r\n    document.querySelector(".keys").addEventListener("click", function (e) {\r\n      var b = e.target.closest("button");\r\n      if (b) press(b.getAttribute("data-key"));\r\n    });\r\n    $("mode-toggle").addEventListener("click", function () {\r\n      var enabled = document.querySelector(".calc").classList.toggle("advanced");\r\n      this.setAttribute("aria-expanded", String(enabled));\r\n      this.textContent = enabled ? "Show Basic" : "Show Advanced";\r\n    });\r\n    document.addEventListener("keydown", function (e) {\r\n      if (e.ctrlKey || e.metaKey || e.altKey) return;\r\n      if (e.key==="Enter" && e.target.closest?.(".mode-toggle, .icons")) return;\r\n      if (press(e.key)) e.preventDefault();\r\n    });\r\n    render("");\r\n  <\/script>\r\n</body>\r\n</html>\r\n';

  // system-files.js
  var calculatorIcons = ["Calculator.png", "Calculator Gloss.png", "Calculator Gradient.png"];
  var version = "aos-system-inventory-v1";
  var apps = "os-apps-dir";
  var retired = /* @__PURE__ */ new Set([
    "company",
    "lucky",
    "money",
    "star",
    "safe",
    "unsafe",
    "bugged",
    "dead",
    "video",
    "music",
    "images",
    "aiservices",
    "aosdevice",
    "system",
    "systemservices",
    "languages",
    "languagecontrol",
    "fileviewsource"
  ]);
  var settingsOnly = /* @__PURE__ */ new Set(["deviceoverpowered", "simulator"]);
  var factoryFile = (f) => !f.uploadId && f.id === "os-program-" + f.systemApp;
  var hiddenLauncher = (f) => factoryFile(f) && (settingsOnly.has(f.systemApp) || retired.has(f.systemApp));
  var extras = [
    ["desktop", "Desktop", "This PC.png"],
    ["notes", "Notes", "Notes.png"],
    ["security", "Security", "Security Shield.png"],
    ["paint", "Paint", "Draw.png"],
    ["minesweeper", "Minesweeper", "Bug.png"],
    ["zipviewer", "ZIP Viewer", "zip.png"],
    ["simulator", "A-OS Simulator", "OS Logo.png"],
    ["deviceoverpowered", "Device-OverPowered", "PC.png"],
    ["aapplications", "A-Applications Login", "Profile.png"],
    ["osegg", "OSegg", "OS Logo.png"],
    ["appuploader", ".app Uploader", "App Uploader.svg"],
    ["filedrop", "FileDrop", "FileDrop.svg"],
    ["pet", "A-OS Pet", "Unnamed app.png"],
    ["tvscreen", "Share A-OS TV Screen", "This PC.png"],
    ["syssearch", "System Search", "Search.svg"],
    ["a-ai", "A-AI", "AI.png"],
    ["family", "Family", "Profile.png"],
    ["childgames", "Child Games", "Bug.png"],
    ["a-store-dev", "A-Store Developer", "Downloads.png"]
  ].map(([id, name, file]) => ({ id, name, file }));
  var lower = (v) => String(v || "").toLowerCase();
  var appFile = (f) => f?.type === "file" && lower(f.name).endsWith(".app");
  var same = (a, b) => a.id === b.id || a.parent === b.parent && lower(a.name) === lower(b.name);
  var source = (name, id, icon) => JSON.stringify({ title: name, app: id, icon }, null, 2);
  function launcher({ id, name, file }) {
    return {
      id: "os-program-" + id,
      systemApp: id,
      parent: apps,
      type: "file",
      name: name + ".app",
      mime: "application/x-aos-app",
      icon: file,
      content: source(name, id, file)
    };
  }
  function descendants(files2, id) {
    const found = /* @__PURE__ */ new Set([id]);
    const children = /* @__PURE__ */ new Map();
    for (const f of files2) {
      if (!children.has(f.parent)) children.set(f.parent, []);
      children.get(f.parent).push(f.id);
    }
    for (const key of found) for (const child of children.get(key) || []) found.add(child);
    return found;
  }
  function without(list, id) {
    const removed = descendants(list, id);
    return list.filter((f) => !removed.has(f.id));
  }
  function parse(file) {
    if (!file) return null;
    if (/^\s*</.test(file.content)) return { html: true, title: file.name.slice(0, -4) };
    try {
      const m = JSON.parse(file.content);
      if (typeof m.app !== "string" || !m.app || typeof m.title !== "string" || !m.title.trim() || m.icon && (typeof m.icon !== "string" || /[/:\\]/.test(m.icon))) return null;
      return { title: m.title, app: m.app, icon: m.icon };
    } catch {
      return null;
    }
  }
  var siteId = (site) => site && (site.storeSlug || site.domain || site.url || site.name);
  function installed(catalog) {
    const registry = /* @__PURE__ */ new Map();
    const names = new Set(JSON.parse(localStorage.getItem("aos-apps") || "[]"));
    for (const site of catalog) if (site.name !== "WebA" && names.has(site.name)) registry.set("site-" + siteId(site), site);
    for (const key of ["aos-dev-apps", "aos-url-apps"]) {
      const entries = JSON.parse(localStorage.getItem(key) || "[]");
      if (Array.isArray(entries)) for (const site of entries) {
        if (site?.name && siteId(site)) registry.set("site-" + siteId(site), site);
      }
    }
    return registry;
  }
  function systemFiles({ files: files2, refresh, notify, openPage, uploads }) {
    let catalog = [], openSite, openAI, samples = [], builtins = [];
    function configure2(available, web, ai, toast) {
      catalog = available;
      openSite = web;
      openAI = ai;
      notify = toast;
    }
    let launch, defaults = [], ready = false, active = false, sites = /* @__PURE__ */ new Map(), registry = /* @__PURE__ */ new Map(), live = /* @__PURE__ */ new Map(), pendingSetup = false;
    const pictures = systemImages();
    let automaticIcons = /* @__PURE__ */ new Map();
    const program = (id) => live.get("os-program-" + id);
    const meta = (id) => {
      const file = program(id);
      if (id === "calculator" && file && /^\s*</.test(file.content)) return { title: file.name.slice(0, -4), icon: file.icon };
      if (!file || file.content === registry.get(id)?.content) return;
      return parse(file);
    };
    function index(list) {
      automaticIcons = folderIcons(list);
      const folder = (id, parent2, name) => list.some((f) => f.type === "folder" && f.id === id && f.parent === parent2 && lower(f.name) === name);
      const root = folder("os-root", "root", "os");
      active = root && folder(apps, "os-root", "apps");
      live = new Map(active ? list.filter((f) => f.parent === apps && appFile(f)).map((f) => [f.id, f]) : []);
      const inside = root ? descendants(list, "os-root") : /* @__PURE__ */ new Set();
      pictures.update(list.filter((f) => inside.has(f.id) && (f.parent !== "os-images-dir" || folder("os-images-dir", "os-root", "images"))));
    }
    function save(list) {
      const json = JSON.stringify(list);
      localStorage.setItem("aos-files", json);
      if (localStorage.getItem("aos-files") !== json) throw Error("A-OS Files is full. Free some space and try again.");
      index(list);
      refresh();
      window.dispatchEvent(new CustomEvent("aos-files-change"));
    }
    function siteLauncher(id, site) {
      const file = launcher({ id, name: site.name, file: "Internet.png" });
      if (registry.has(site.name) || [...registry.values()].some((f) => lower(f.name) === lower(file.name))) file.name = site.name + " (Web).app";
      return file;
    }
    function uploadFile(item, list) {
      const names = new Set(list.filter((f) => f.parent === apps).map((f) => lower(f.name)));
      let name = item.name;
      for (let n2 = 2; names.has(lower(name)); n2++) name = item.name.slice(0, -4) + " (" + n2 + ").app";
      return { ...item, name, parent: apps, id: "os-upload-" + item.uploadId, x: void 0, y: void 0 };
    }
    function init(existing, base, media2, native) {
      const first = !localStorage.getItem(version);
      const deleted = localStorage.getItem("aos-os-deleted") === "true";
      const legacyRemoval = deleted && !localStorage.getItem("aos-files");
      const list = existing.filter((f) => {
        if (legacyRemoval && f.id.startsWith("os-")) return false;
        if (!factoryFile(f) || !retired.has(f.systemApp)) return true;
        return f.content !== source(f.name.slice(0, -4), f.systemApp, f.icon);
      });
      registry = new Map([...native, ...extras].map((item) => [item.id, launcher(item)]));
      builtins = [...registry.values()];
      const calculatorFile = registry.get("calculator");
      const previous = list.find((f) => f.id === calculatorFile.id);
      if (previous?.content === calculatorFile.content) previous.content = calculator_default;
      calculatorFile.content = calculator_default;
      sites = installed(catalog);
      for (const [id, site] of sites) registry.set(id, siteLauncher(id, site));
      const hello = base.find((f) => f.id === "hello-app-html");
      samples = base.filter((f) => f.id === "hello-app" || f.id === "hello-app-html");
      registry.set("hello", { ...launcher({ id: "hello", name: "Hello", file: "Unnamed app.png" }), content: hello.content });
      builtins.push(registry.get("hello"));
      defaults = [...base.filter((f) => f.id.startsWith("os-")), ...media2, ...imageFiles(media2), ...registry.values()];
      const merge = (f) => {
        if (!list.some((g2) => same(f, g2))) list.push({ ...f });
      };
      for (const f of base) if (!f.id.startsWith("os-") && !f.id.startsWith("hello-app")) merge(f);
      if (first && !deleted) {
        for (const f of defaults) merge(f);
        for (const f of existing) if (f.uploadId && f.parent === "root" && !list.some((g2) => g2.parent === apps && g2.uploadId === f.uploadId)) list.push(uploadFile(f, list));
      }
      if (!first && !localStorage.getItem("aos-calculator-art-v1") && list.some((f) => f.id === "os-images-dir")) {
        for (const file of defaults) if (calculatorIcons.slice(1).includes(file.name)) merge(file);
      }
      if (!first && list.some((f) => f.id === apps)) {
        const runner = registry.get("cmdrunner");
        if (runner) merge(runner);
        if (!localStorage.getItem("aos-desktop-app-v1")) merge(registry.get("desktop"));
        for (const file of defaults) if (file.name === "CMD Runner.svg") merge(file);
      }
      const desktop = list.find((f) => f.id === "hello-app");
      if (desktop) {
        const original = list.find((f) => f.id === "hello-app-html");
        const target = list.find((f) => f.id === "os-program-hello");
        if (original && target && first) target.content = original.content;
      } else if (first) merge(base.find((f) => f.id === "hello-app"));
      pendingSetup = first;
      ready = true;
      index(list);
      return list;
    }
    function syncSites() {
      const next = installed(catalog), list = files2();
      let modified = false;
      for (const [id, site] of next) {
        if (sites.has(id)) continue;
        const file = siteLauncher(id, site);
        registry.set(id, file);
        if (active && !list.some((f) => same(f, file))) {
          list.push(file);
          modified = true;
        }
      }
      for (const id of sites.keys()) if (!next.has(id)) {
        const i2 = list.findIndex((f) => f.id === "os-program-" + id);
        if (i2 >= 0) {
          list.splice(i2, 1);
          modified = true;
        }
        registry.delete(id);
      }
      sites = next;
      if (modified) save(list);
    }
    function changed(key, value) {
      if (key === "aos-files") {
        if (value == null) {
          localStorage.removeItem(version);
          return;
        }
        let list;
        try {
          list = JSON.parse(value);
        } catch {
          return;
        }
        if (!Array.isArray(list)) return;
        if (ready || localStorage.getItem(version)) index(list);
        if (ready && !localStorage.getItem("aos-calculator-art-v1")) localStorage.setItem("aos-calculator-art-v1", "1");
        if (ready && program("desktop")) localStorage.setItem("aos-desktop-app-v1", "1");
        if (pendingSetup) {
          pendingSetup = false;
          localStorage.setItem(version, "1");
          localStorage.removeItem("aos-os-deleted");
        }
      }
      if (ready && (key === "aos-dev-apps" || key === "aos-url-apps" || key === "aos-apps")) queueMicrotask(syncSites);
    }
    if (localStorage.getItem(version)) index(files2());
    window.addEventListener("storage", (e2) => changed(e2.key, e2.newValue));
    function restore() {
      const list = files2();
      const missing2 = [...defaults.filter((f) => !f.systemApp), ...registry.values()].filter((f) => !list.some((item) => same(item, f)));
      if (!missing2.length) return notify("All system files are present. Use Edit .app to reset a changed launcher.");
      if (!confirm("Restore " + missing2.length + " missing A-OS files? Your existing files and changes will stay in place.")) return;
      try {
        save([...list, ...missing2]);
        if (missing2.some((file) => file.systemApp === "desktop")) window.AOS_DESKTOP?.start();
        notify("Restored " + missing2.length + " system files.");
      } catch (error) {
        notify(error.message);
      }
    }
    function resetSystem(update) {
      if (!ready) throw Error("Wait for A-OS to finish starting.");
      const templates = defaults.filter((f) => !f.systemApp);
      const programs2 = [...registry.values()];
      const next = refreshedFiles(files2(), [...templates, ...samples], programs2, uploadFile);
      const overrides = JSON.parse(localStorage.getItem("aos-app-overrides") || "{}");
      for (const id of registry.keys()) delete overrides[id];
      const disabled = JSON.parse(localStorage.getItem("aos-disabled-apps") || "[]").filter((id) => !registry.has(id));
      save(next);
      localStorage.setItem("aos-app-overrides", JSON.stringify(overrides));
      localStorage.setItem("aos-disabled-apps", JSON.stringify(disabled));
      update(overrides, disabled);
    }
    function programs() {
      return [...live.values()].filter((file) => !hiddenLauncher(file)).map((file) => {
        const original = registry.get(file.systemApp);
        return { file, original: original?.name, title: meta(file.systemApp)?.title };
      });
    }
    const actions = {
      desktop: () => window.AOS_DESKTOP.start(),
      filedrop: () => window.AOS_FILEDROP.open(),
      pet: () => window.AOS_PET.open(),
      syssearch: () => window.AOS_OPEN_SEARCH(),
      family: () => window.AOS_FAMILY_DEVICE.open(),
      childgames: () => window.AOS_FAMILY_DEVICE.games(),
      "a-store-dev": () => window.AOS_STORE_PLATFORM.openDeveloper(),
      "a-ai": () => openAI(),
      tvscreen: () => window.AOS_OPEN_TV_SCREEN()
    };
    function start(id) {
      if (sites.has(id)) openSite(sites.get(id));
      else if (Object.hasOwn(actions, id)) actions[id]();
      else launch(id);
    }
    function unavailable(name) {
      document.querySelector(".launcher header button")?.click();
      notify("Cannot open " + name + ". Check /OS/Apps or press Shift + Alt + A to restore system files.");
      return true;
    }
    function intercept(id, site) {
      if (id === "webapp") {
        if (site?.aosUploader === "picker") id = "appuploader";
        else if (site?.aosUploader) return false;
        else id = "site-" + siteId(site);
      }
      if (!ready || !registry.has(id)) return false;
      const seen = /* @__PURE__ */ new Set();
      let target = id;
      while (!seen.has(target) && registry.has(target)) {
        seen.add(target);
        const f = program(target), config2 = parse(f);
        if (!config2) return unavailable(registry.get(target).name);
        if (config2.html) {
          if (target === "calculator") {
            if (target === id) return false;
            start(target);
          } else openPage(f);
          return true;
        }
        if (config2.app === target) {
          if (target === id) return false;
          start(target);
          return true;
        }
        target = config2.app;
      }
      notify("Invalid app target or circular link. Edit /OS/Apps/" + registry.get(id).name + ".");
      return true;
    }
    function calculatorIcon(index2) {
      const current = program("calculator");
      if (!current || !/^[012]$/.test(index2)) return;
      const icon = calculatorIcons[Number(index2)];
      if (icon !== current.icon) save(files2().map((file) => file.id === current.id ? { ...file, icon } : file));
    }
    function navigate(file) {
      if (file.id !== "os-root") return false;
      window.dispatchEvent(new CustomEvent("aos-files-navigate", { detail: { folder: file.id } }));
      return true;
    }
    function handle(file) {
      if (file?.id === "hello-app" || file?.id === "hello-app-html") return intercept("hello");
      if (file?.uploadId) return false;
      if (file?.systemApp) {
        if (!live.has(file.id) || !registry.has(file.systemApp)) return unavailable(file.name);
        if (!intercept(file.systemApp)) start(file.systemApp);
        return true;
      }
      if (file?.parent === apps && appFile(file)) {
        if (!live.has(file.id)) return unavailable(file.name);
        openPage(live.get(file.id));
        return true;
      }
      return false;
    }
    function editable(file) {
      return appFile(file) && live.has(file.id);
    }
    const edit = (file) => editApp({
      file: live.get(file.id),
      original: registry.get(file.systemApp),
      parse,
      get: (id) => live.get(id),
      valid: (id) => registry.has(id),
      uploads,
      notify,
      write: (updated) => save(files2().map((f) => f.id === updated.id ? updated : f))
    });
    return {
      init,
      configure: configure2,
      bind(fn) {
        launch = fn;
      },
      changed,
      without,
      restore,
      resetSystem,
      programs,
      save,
      handle,
      intercept,
      meta,
      edit,
      editable,
      navigate,
      hiddenLauncher,
      retiredApp: (id) => retired.has(id),
      builtins: () => builtins.filter((file) => !hiddenLauncher(file)),
      desktopReady: () => parse(program("desktop"))?.app === "desktop",
      folderIcon: (id) => automaticIcons.get(id),
      calculatorIcon,
      calculatorIndex: () => Math.max(0, calculatorIcons.indexOf(program("calculator")?.icon)),
      image: pictures.image,
      reconcile: pictures.reconcile,
      fromOS: pictures.fromOS,
      get: (id) => live.get(id),
      get active() {
        return active;
      },
      uploadFile,
      unavailable
    };
  }

  // cmd-runner.js
  init_define_AOS_BUNDLED_IMAGES();

  // cmd-runner.css
  var cmd_runner_default = '.cmd-runner {\n  --ink:#102c42; --blue:#0767ca;\n  width:min(504px,calc(100vw - 28px));max-width:none;max-height:calc(100dvh - 28px);\n  margin:auto;position:fixed;inset:0;padding:20px;overflow:auto;color:var(--ink);color-scheme:light;\n  border:1px solid #fff;border-radius:25px;background:linear-gradient(135deg,#e4f7fffa,#f5f9ffef);\n  box-shadow:0 20px 70px #00112e45, inset 0 -1px 1px #b5cfe8;\n  backdrop-filter:blur(28px);font:400 14px/1.4 Poppins,"Segoe UI",sans-serif\n}\n.cmd-runner::backdrop {background:#00122547}\n.cmd-runner [hidden],.cmd-runner [role=status]:empty {display:none}\n.cmd-runner :is(input,button) {font:inherit;margin:0;padding:0;background:none;border:none;color:inherit}\n.cmd-runner button {cursor:pointer}\n.cmd-runner :focus-visible {outline:2px solid var(--blue);outline-offset:2px}\n.cmd-runner :is(header,footer,form) {display:flex;align-items:center;gap:10px}\n.cmd-runner header {margin-bottom:17px}\n.cmd-runner header span,.cmd-runner .cmd-symbol,.cmd-runner .cmd-close {display:grid;place-items:center;flex:none;width:36px;height:36px;border-radius:12px}\n.cmd-runner header span {background:linear-gradient(140deg,#005767,#101733);color:#78f7dd}\n.cmd-runner h2,.cmd-runner h3 {font-size:19px;font-weight:600;color:var(--ink);margin:0}\n.cmd-runner svg,.cmd-runner img {display:block;width:21px;height:21px;object-fit:contain}\n.cmd-runner .cmd-close {margin-left:auto;color:#436278;border-radius:50%}\n.cmd-runner .cmd-close:hover {background:#d7e3ec}\n.cmd-runner form {border-radius:15px;background:white;border:1px solid #bfd0e0;padding:6px 6px 6px 14px}\n.cmd-runner form:focus-within {border-color:#1381e7;box-shadow:0 0 0 3px #0e80fb1c}\n.cmd-runner input[type=text] {min-width:0;width:100%;outline:none;font-size:15px}\n.cmd-runner input::placeholder {color:#6b7f92}\n.cmd-runner .cmd-go,.cmd-runner footer button {border-radius:10px;padding:9px 18px;font-weight:600}\n.cmd-runner button.cmd-go {background:var(--blue);color:white}\n.cmd-runner button.cmd-go:hover {background:#0054a8}\n.cmd-list {margin:14px -2px 0;max-height:min(43vh,285px);padding:3px;overflow:auto}\n.cmd-list button {display:flex;width:100%;gap:12px;border-radius:14px;align-items:center;text-align:left;padding:10px}\n.cmd-list button.cmd-selected,.cmd-list button:hover {background:#fff;box-shadow:0 1px 4px #16477c18}\n.cmd-list .cmd-symbol {background:#dbeeff;color:var(--blue)}\n.cmd-list .cmd-symbol img {width:30px;height:30px}\n.cmd-list button>span:nth-child(2) {min-width:0;flex:1}\n.cmd-list b,.cmd-list small {display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.cmd-list b {font-size:14px;font-weight:600}\n.cmd-list small {color:#52697e;font-size:12px;margin-top:2px}\n.cmd-list button>svg {width:17px;color:#6084a2}\n.cmd-runner p {margin:12px 0 0;line-height:1.6}\n.cmd-runner [role=status] {color:#804013;font-size:13px}\n.cmd-runner footer {justify-content:end;margin-top:20px}\n@media(max-width:470px) {\n  .cmd-runner {padding:14px}\n  .cmd-runner .cmd-go,.cmd-runner footer button {padding:9px 12px}\n  .cmd-list small {white-space:normal}\n}\n@media(prefers-reduced-motion:no-preference) {\n  .cmd-runner[open] {animation:show-cmd .18s ease-out}\n  @keyframes show-cmd {from {opacity:0;translate:0 10px;scale:.98}}\n}\n.cmd-runner .cmd-guest-note {font-size:12px;color:#476178}\n.cmd-guest[open] {\n  position:fixed;inset:0;margin:0;display:grid;grid-template-rows:auto minmax(0,1fr);\n  width:100%;height:100%;max-width:none;max-height:none;padding:0;border:none;\n  background:#132e43;color:white;font:13px/1.3 Poppins,"Segoe UI",sans-serif\n}\n.cmd-guest header {display:flex;align-items:center;gap:12px;padding:6px 12px}\n.cmd-guest header span {font-size:12px;color:#cce7f6}\n.cmd-guest header button {margin-left:auto;flex:none;color:white;font:inherit;background:#ffffff19;border:1px solid #ffffff55;border-radius:8px;padding:5px 10px;cursor:pointer}\n.cmd-guest header button:hover {background:#ffffff32}\n.cmd-guest iframe {width:100%;height:100%;border:0}\n.cmd-guest p {position:absolute;left:50%;top:45%;translate:-50% 0;text-align:center}\n.cmd-restart:not([hidden]) {\n  position:fixed;bottom:20px;inset-inline:0;margin-inline:auto;width:max-content;transform:none!important;z-index:2147483000;\n  display:flex;align-items:center;gap:13px;text-align:left;\n  font:500 14px/1.5 Poppins,"Segoe UI",sans-serif;white-space:nowrap;cursor:pointer;\n  background:#101921;border:1px solid #344350;color:#e9f7ff;border-radius:16px;padding:10px 17px\n}\n.cmd-restart b {color:#77defc;font:600 22px/1 monospace}\n.cmd-restart small {display:block;font-size:11px;color:#aabfce}\n.cmd-restart:is(:hover,:focus-visible) {border-color:#73dafb;background:#142332}\nhtml[data-desktop-stopped] :is(body,#root,main.desktop) {background:#000!important}\nhtml[data-desktop-stopped] main.desktop::before,\nhtml[data-desktop-stopped] main.desktop::after,\nhtml[data-desktop-stopped] #aos-desktop-widgets-layer,\nhtml[data-desktop-stopped] .aos-concept-snapbar,\nhtml[data-desktop-stopped] .aos-concept-widget-rail,\nhtml[data-desktop-stopped] #aos-pet-desktop,\nhtml[data-desktop-stopped] main.desktop > :not(.window-host,.system-window,.aos-runner-setup,#aos-custom-pointer,[role="alert"],[role="dialog"]) {display:none!important}\n';

  // desktop-process.js
  init_define_AOS_BUNDLED_IMAGES();
  var task = {
    id: "desktop",
    name: "Desktop.app",
    type: "app",
    status: "running",
    pid: 120,
    cpu: 0.5,
    memoryMb: 48,
    icon: "This PC.png",
    isBackground: false,
    description: "Wallpaper, icons and taskbar \xB7 Run desktop in CMD Runner to restart"
  };
  var core = /* @__PURE__ */ new Set(["system", "systemservices", "taskmanager", "aosdevice", "languagecontrol", "languages", "fileviewsource", "deviceoverpowered", "recovery"]);
  function skipDesktop(state, windows, random = Math.random) {
    const limit2 = state?.taskLimit || 40;
    return state?.tasks >= limit2 || state?.unresponsiveApps >= 10 || windows.filter((w2) => !core.has(w2.app)).length >= limit2 || random() < 1 / 20;
  }
  function installDesktop(system, open, show) {
    let screen, active = false;
    const listeners = /* @__PURE__ */ new Set();
    const button = document.createElement("button");
    button.type = "button";
    button.className = "cmd-restart";
    button.hidden = true;
    button.innerHTML = "<b>\u203A_</b><span>CMD Runner<small></small></span>";
    button.onclick = () => open();
    document.body.append(button);
    function render(running, reason = "") {
      active = running;
      const stopped = screen === "desktop" && !running;
      document.documentElement.toggleAttribute("data-desktop-stopped", stopped);
      button.hidden = !stopped;
      button.querySelector("small").textContent = reason === "missing" ? "Run refresh sys to repair Desktop.app" : "Run desktop to start Desktop.app";
      for (const update of listeners) update();
    }
    function start() {
      if (screen !== "desktop") return false;
      if (!system.desktopReady()) {
        render(false, "missing");
        return false;
      }
      render(true);
      show();
      return true;
    }
    window.AOS_DESKTOP = {
      screen(next, windows) {
        const unlock = screen === "login" && next === "desktop";
        screen = next;
        if (next !== "desktop") return render(false);
        if (!system.desktopReady()) return render(false, "missing");
        const guard = window.AOS_RESPONSIVENESS_GUARD?.getState();
        render(!unlock || window.AOS_GUEST?.simulator || !skipDesktop(guard, windows));
      },
      subscribe(fn) {
        listeners.add(fn);
        return () => listeners.delete(fn);
      },
      current: () => active ? task : null,
      stop() {
        if (screen === "desktop") render(false);
      },
      start
    };
  }

  // guest.js
  init_define_AOS_BUNDLED_IMAGES();
  function guestBootstrap(simulator) {
    class MemoryStorage {
      #data = /* @__PURE__ */ new Map();
      get length() {
        return this.#data.size;
      }
      key(n2) {
        return [...this.#data.keys()][n2] ?? null;
      }
      getItem(key) {
        return this.#data.get(String(key)) ?? null;
      }
      setItem(key, value) {
        this.#data.set(String(key), String(value));
      }
      removeItem(key) {
        this.#data.delete(String(key));
      }
      clear() {
        this.#data.clear();
      }
    }
    Object.defineProperties(window, {
      Storage: { value: MemoryStorage },
      localStorage: { value: new MemoryStorage() },
      sessionStorage: { value: new MemoryStorage() }
    });
    delete window.BroadcastChannel;
    const prefs = {
      "aos-configured": "true",
      "aos-no-locking": "true",
      "aos-profile": "Guest",
      "aos-profile-password-Guest": "",
      "aos-username": "Guest",
      "aos-last-seen-release": "4.1",
      "aos-install-release": "4.1"
    };
    if (simulator) prefs["aos-desktop-widgets"] = "[]";
    for (const [key, value] of Object.entries(prefs)) localStorage.setItem(key, value);
    const channel = new MessageChannel();
    window.AOS_GUEST = {
      simulator,
      packages: /* @__PURE__ */ new Map(),
      leave: () => channel.port1.postMessage("leave")
    };
    const ready = new MutationObserver(() => {
      if (!document.querySelector("main.desktop") || !window.AOS_CMD_RUNNER) return;
      ready.disconnect();
      channel.port1.onmessage = (event) => {
        const { command, file } = event.data;
        window.AOS_CMD_RUNNER.open(command, file);
      };
      parent.postMessage("aos-guest-ready", "*", [channel.port2]);
    });
    ready.observe(document.documentElement, { childList: true, subtree: true });
  }
  function guestDocument(simulator = false) {
    const assets = [
      "user-profiles",
      "default-sounds",
      "classic-artwork",
      "device-style",
      "setup",
      "browser-compat",
      "security-service",
      "desktop-extras",
      "web-uploader",
      "filedrop",
      "sys-search",
      "taskbar-studio",
      "window-experience",
      "widget-studio",
      "motion",
      "desktop-hub",
      "astore-runtime",
      "store-platform",
      "pet",
      "screenshot-studio",
      "3-runtime",
      "tv-screen",
      "responsiveness-guard"
    ];
    const styles2 = [...document.querySelectorAll('link[rel="stylesheet"]')].filter((link) => {
      const url = new URL(link.href);
      return url.origin === location.origin && url.pathname.endsWith(".css");
    }).map((link) => {
      const sheet = document.createElement("link");
      sheet.rel = "stylesheet";
      sheet.href = link.href;
      return sheet.outerHTML;
    }).join("");
    const scripts = assets.flatMap((name) => {
      const file = name === "astore-runtime" ? name : "aos-" + name;
      const script = document.querySelector('script[src^="./' + file + '.js"]');
      return script ? ['<script defer src="' + script.src + '"><\/script>'] : [];
    }).join("");
    return '<!doctype html><html lang="en" data-aos-surface="desktop"><head><meta charset="utf-8"><title>A-OS Guest</title><script>(' + guestBootstrap.toString() + ")(" + simulator + ")<\/script>" + styles2 + scripts + '<script defer src="./assets/index-D5wdOlTt-managed9.js?v=sim1"><\/script></head><body><div id="root"></div></body></html>';
  }
  function mountSimulator(host) {
    if (window.AOS_GUEST?.simulator) {
      host.textContent = "A simulator is already running. Use the device controls above this desktop.";
      return;
    }
    host.innerHTML = '<div class="sim-tools"><select aria-label="Device size"><option value="desktop">Desktop</option><option value="tablet">Tablet</option><option value="phone">Phone</option></select><span class="sim-size"></span><button type="button" data-rotate title="Rotate device"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="2.5" width="12" height="19" rx="2" transform="rotate(-45 12 12)"/><path d="M3 9V3h6M21 15v6h-6"/></svg>Rotate</button><button type="button" data-restart title="Start a new temporary session"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11a8 8 0 1 1 2 6M4 4v7h7"/></svg>Restart</button></div><div class="sim-stage"><span role="status"></span></div><div class="sim-caption">Temporary desktop \xB7 Files clear on restart or close</div>';
    const devices = { desktop: [1280, 800], tablet: [820, 1080], phone: [390, 844] };
    const select = host.querySelector("select"), stage = host.querySelector(".sim-stage");
    const status = stage.querySelector("span"), size = host.querySelector(".sim-size");
    let rotated = false, frame, port, timer;
    function fit() {
      let [width, height] = devices[select.value];
      if (rotated) [width, height] = [height, width];
      size.textContent = width + " \xD7 " + height;
      if (!frame || !stage.clientWidth || !stage.clientHeight) return;
      const scale = Math.max(0.01, Math.min((stage.clientWidth - 24) / width, (stage.clientHeight - 24) / height, 1));
      Object.assign(frame.style, { width: width + "px", height: height + "px", transform: "translate(-50%,-50%) scale(" + scale + ")" });
    }
    function stop() {
      clearTimeout(timer);
      port?.close();
      frame?.remove();
      frame = port = null;
    }
    function message(event) {
      if (!frame || event.source !== frame.contentWindow || event.origin !== "null" || event.data !== "aos-guest-ready" || !event.ports[0]) return;
      clearTimeout(timer);
      port = event.ports[0];
      port.onmessage = (e2) => {
        if (e2.data === "leave") boot();
      };
      status.hidden = true;
      frame.style.visibility = "visible";
    }
    function boot() {
      stop();
      status.hidden = false;
      status.textContent = "Starting A-OS\u2026";
      frame = document.createElement("iframe");
      frame.title = "A-OS simulator";
      frame.sandbox = "allow-scripts allow-forms allow-modals";
      frame.style.visibility = "hidden";
      frame.srcdoc = guestDocument(true);
      stage.append(frame);
      fit();
      timer = setTimeout(() => {
        stop();
        status.textContent = "A-OS couldn\u2019t start. Check your connection and select Restart.";
      }, 18e3);
    }
    select.onchange = () => {
      rotated = false;
      fit();
    };
    host.querySelector("[data-rotate]").onclick = () => {
      rotated = !rotated;
      fit();
    };
    host.querySelector("[data-restart]").onclick = boot;
    const observer = new ResizeObserver(fit);
    observer.observe(stage);
    window.addEventListener("message", message);
    boot();
    return () => {
      window.removeEventListener("message", message);
      observer.disconnect();
      stop();
      host.replaceChildren();
    };
  }
  window.AOS_SIMULATOR = { mount: mountSimulator };
  function startGuest(command, file) {
    const box = document.createElement("dialog");
    box.className = "cmd-guest";
    box.setAttribute("aria-label", "Guest desktop");
    box.innerHTML = '<header><b>Guest</b><span>Files disappear when you leave.</span><button type="button">Leave guest</button></header><p role="status">Opening guest desktop\u2026</p><iframe title="Guest desktop" sandbox="allow-scripts allow-forms allow-downloads allow-modals"></iframe>';
    const frame = box.querySelector("iframe"), status = box.querySelector("p");
    let port;
    function connected(event) {
      if (event.source !== frame.contentWindow || event.origin !== "null" || event.data !== "aos-guest-ready" || !event.ports[0]) return;
      window.removeEventListener("message", connected);
      clearTimeout(timer);
      status.remove();
      port = event.ports[0];
      port.onmessage = (event2) => {
        if (event2.data === "leave") box.close();
      };
      frame.focus();
      if (command !== "desktop") port.postMessage({ command, file });
    }
    const timer = setTimeout(() => {
      status.textContent = "Guest desktop could not start. Leave guest and try again.";
    }, 18e3);
    box.querySelector("button").onclick = () => box.close();
    box.oncancel = (event) => event.preventDefault();
    box.onclose = () => {
      window.removeEventListener("message", connected);
      clearTimeout(timer);
      port?.close();
      box.remove();
    };
    window.addEventListener("message", connected);
    frame.srcdoc = guestDocument();
    document.body.append(box);
    box.showModal();
  }

  // cmd-runner.js
  var normalize = (text) => String(text || "").toLowerCase().replace(/\.app$/i, "").replace(/[\s._-]+/g, "");
  var title = (name) => name.replace(/\.app$/i, "");
  var icons = {
    upload: '<path d="M12 16V3m-5 5 5-5 5 5M4 14v5q0 2 2 2h12q2 0 2-2v-5"/>',
    desktop: '<rect x="2.5" y="4" width="19" height="13" rx="2"/><path d="M12 17v4m-5 0h10"/>',
    setup: '<path d="M4 7h5m4 0h7M4 17h10m4 0h2"/><circle cx="11" cy="7" r="2.4"/><circle cx="16" cy="17" r="2.4"/>',
    repair: '<path d="M3 10a9 9 0 1 1 1 7m-1-7V4m0 6h6"/>'
  };
  var svg = (path) => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + path + "</svg>";
  function installRunner({ system, files: files2, upload, launchFile, icon, profile, looseApps }) {
    const style = document.createElement("style");
    style.textContent = cmd_runner_default;
    document.head.append(style);
    let shell, dialog;
    function bind(next) {
      if (dialog?.open && shell?.screen === "desktop" && (next.screen !== shell.screen || next.profile !== shell.profile)) dialog.close();
      shell = next;
      if (window.AOS_RUNNER_PENDING && system.builtins().length) {
        delete window.AOS_RUNNER_PENDING;
        queueMicrotask(() => open());
      }
    }
    function showDesktop() {
      shell.desktop();
      document.querySelectorAll(".aos-filedrop-window [data-fd-minimize], .aos-screenshot-window [data-screenshot-minimize], .astore-app-instance [data-window-minimize]").forEach((button) => button.click());
    }
    installDesktop(system, open, showDesktop);
    function addPrograms(add, close, message) {
      const overrides = JSON.parse(localStorage.getItem("aos-app-overrides") || "{}");
      const all = files2();
      for (const { file: item, original, title: custom } of system.programs()) {
        if (item.systemApp === "cmdrunner" || item.systemApp === "desktop") continue;
        const label = custom || overrides[item.systemApp]?.name || title(item.name);
        const shortcut = item.uploadId && all.find((row) => row.id === item.uploadId);
        const src = icon(item) || overrides[item.systemApp]?.icon || item.icon;
        const aliases = [original, item.name, item.systemApp, shortcut?.name];
        if (item.systemApp === "weba") aliases.push("browser", "internet");
        if (item.systemApp === "storage") aliases.push("storages");
        add(
          label,
          item.uploadId ? "Uploaded app" : item.systemApp?.startsWith("site-") ? "Installed app" : "A-OS app",
          () => {
            close();
            launchFile(item);
          },
          "app",
          aliases,
          src
        );
      }
      for (const file of looseApps(all)) {
        add(title(file.name), "A-OS Files", () => {
          close();
          launchFile(file);
        }, "app", [file.name], file.icon || "Unnamed app.png");
      }
      for (const folder of all.filter((item) => item.type === "folder" && /\.app$/i.test(item.name) && item.id !== "hello-app" && !item.hidden && !item.protected)) {
        const entry = all.find((child) => child.parent === folder.id && /\.html\.app$/i.test(child.name));
        if (!entry?.content) continue;
        add(title(folder.name), "App folder", () => {
          const reason = window.AOS_SECURITY_API.dangerReason(entry, "app");
          if (reason) return message("A-OS Security blocked this app. " + reason);
          close();
          shell.folder(folder, entry.content);
        }, "app", [folder.name], icon(folder) || folder.icon);
      }
    }
    function appEntries() {
      if (shell?.screen !== "desktop") return [];
      const list = [];
      addPrograms((name, detail, action, key, aliases, src) => {
        const image = src || "System.png";
        const url = /^(?:data:image\/|blob:|https?:|\.?\/)/i.test(image) ? image : "./assets/icons/" + image;
        list.push({ name, detail, action, aliases: aliases.filter(Boolean), icon: url, type: "App" });
      }, () => {
      }, (message) => window.dispatchEvent(new CustomEvent("aos-notification", { detail: { message } })));
      return list;
    }
    function open(command, guestFile) {
      if (dialog?.open) {
        dialog.querySelector("input[type=text]")?.focus();
        return;
      }
      const owner = profile();
      const unlocked = () => shell?.screen === "desktop" && profile() === owner && !!document.querySelector(".desktop");
      const fresh = () => localStorage.getItem("aos-configured") !== "true";
      const guest = !unlocked() && !window.AOS_GUEST;
      const box = dialog = document.createElement("dialog");
      box.className = "cmd-runner";
      box.setAttribute("aria-labelledby", "cmd-heading");
      box.innerHTML = '<header><span aria-hidden="true">' + svg('<path d="m4 5 7 7-7 7m9 0h7"/>') + '</span><h2 id="cmd-heading">CMD Runner</h2><button type="button" class="cmd-close" aria-label="Close">' + svg('<path d="m6 6 12 12M18 6 6 18"/>') + '</button></header><form><input type="text" aria-label="App name or command" placeholder="Type an app name or command" autocomplete="off" spellcheck="false"><button class="cmd-go" type="submit">Run</button></form><div class="cmd-list" data-no-translate=""></div><p role="status"></p><div class="cmd-confirm" hidden><h3>Restore system images and apps?</h3><p>Refresh sys replaces edited built-in apps and images with the originals and brings back missing ones. Your personal files, uploaded apps and profile stay in place.</p><footer><button type="button">Cancel</button><button type="button" class="cmd-go">Restore originals</button></footer></div><input type="file" data-aos-allowed-picker="true" hidden aria-label="Upload file">';
      const get = (selector) => box.querySelector(selector);
      const field = get("input[type=text]"), list = get(".cmd-list"), status = get("[role=status]"), file = get("input[type=file]");
      const confirm2 = get(".cmd-confirm"), form = get("form");
      let selection = 0, matches = [], working = false;
      box.onclose = () => box.remove();
      get(".cmd-close").onclick = () => box.close();
      const message = (text) => {
        status.textContent = text;
      };
      const items = [];
      function add(label, detail, action, key, aliases = [], src) {
        items.push({ label, detail, action, key, src, terms: [label, ...aliases].map(normalize).filter(Boolean) });
      }
      if (guest) {
        const notice = document.createElement("p");
        notice.className = "cmd-guest-note";
        notice.textContent = "Signed out \xB7 Commands open a temporary guest desktop. Files disappear when you leave.";
        form.after(notice);
        const enter = (name, file2) => {
          box.close();
          startGuest(name, file2);
        };
        add("Upload file", "Add a file to the guest desktop", () => file.click(), "upload", ["upld file", "upload", "import file"]);
        add("Desktop", "Start a guest desktop", () => enter("desktop"), "desktop", ["show desktop"]);
        add("Setup", fresh() ? "Set up A-OS" : "Open guest preferences", () => {
          if (!fresh()) return enter("setup");
          box.close();
          if (document.querySelector(".hello-setup")) window.dispatchEvent(new Event("aos-show-setup"));
          else location.reload();
        }, "setup", ["settup", "setup a-os"]);
        add("Refresh sys", "Restore guest apps and images", () => enter("refresh sys"), "repair", ["refresh system", "reset images and apps"]);
        for (const app of system.builtins()) {
          if (["desktop", "cmdrunner"].includes(app.systemApp)) continue;
          const aliases = [app.systemApp];
          if (app.systemApp === "weba") aliases.push("browser", "internet");
          add(title(app.name), "Open as Guest", () => enter(app.systemApp), "app", aliases, app.icon);
        }
      }
      if (window.AOS_GUEST) add("Leave guest", "Discard guest files and go back", window.AOS_GUEST.leave, "desktop", ["exit", "log out"]);
      if (unlocked()) {
        add("Upload file", "Add a file or .app to your desktop", () => file.click(), "upload", ["upld file", "upload", "import file"]);
        add("Desktop", "Minimize windows and show the desktop", () => {
          if (window.AOS_DESKTOP.start()) box.close();
          else message("Desktop.app is missing or changed. Run refresh sys to restore it.");
        }, "desktop", ["show desktop"]);
        add("Setup", "Language, icons, search and internet", () => {
          box.close();
          shell.setup();
        }, "setup", ["settup", "setup a-os"]);
        add("Refresh sys", "Restore system images and apps", () => confirming(true), "repair", ["refresh system", "reset images and apps", "reset apps and images"]);
        addPrograms(add, () => box.close(), message);
      }
      function confirming(show) {
        form.hidden = list.hidden = show;
        confirm2.hidden = !show;
        message("");
        (show ? get("footer button") : field).focus();
      }
      get("footer button").onclick = () => confirming(false);
      get("footer .cmd-go").onclick = () => {
        if (!unlocked()) return box.close();
        try {
          system.resetSystem(shell.reset);
          if (!window.AOS_DESKTOP.current()) window.AOS_DESKTOP.start();
          box.close();
          window.dispatchEvent(new CustomEvent("aos-notification", { detail: { message: "System images and apps restored. Reopen apps to see changes." } }));
        } catch (error) {
          message(error.message);
        }
      };
      file.onchange = () => receive(file.files[0]);
      async function receive(selected) {
        if (selected && guest) {
          box.close();
          return startGuest("upload", selected);
        }
        if (!selected || !unlocked()) return;
        working = true;
        message("Adding file\u2026");
        try {
          await upload(selected);
          box.close();
        } catch (error) {
          message(error.message);
        } finally {
          file.value = "";
          working = false;
        }
      }
      ;
      function mark() {
        [...list.children].forEach((node, i2) => node.classList.toggle("cmd-selected", i2 === selection));
        list.children[selection]?.scrollIntoView({ block: "nearest" });
      }
      function run(index) {
        if (working || !confirm2.hidden) return;
        if (!matches[index]) return message("No matching app or command. Try Refresh sys for a missing app.");
        if (!guest && !unlocked() && !window.AOS_GUEST) return box.close();
        matches[index].action();
      }
      function render() {
        const query = normalize(field.value.trim().replace(/^open\s+/i, ""));
        const score = (item) => item.terms.some((t2) => t2 === query) ? 0 : item.terms.some((t2) => t2.startsWith(query)) ? 1 : 2;
        matches = query ? items.filter((item) => item.terms.some((t2) => t2.includes(query))).sort((a, b) => score(a) - score(b)) : items.filter((item) => item.key !== "app");
        selection = 0;
        list.replaceChildren();
        message(!matches.length ? "No matching app or command." : "");
        for (const [index, item] of matches.entries()) {
          const row = document.createElement("button");
          row.type = "button";
          row.innerHTML = '<span class="cmd-symbol"></span><span><b></b><small></small></span>' + svg('<path d="M5 12h14m-6-6 6 6-6 6"/>');
          row.querySelector("b").textContent = item.label;
          row.querySelector("small").textContent = item.detail;
          const badge = row.firstChild;
          if (item.key !== "app") badge.innerHTML = svg(icons[item.key]);
          else {
            const img = document.createElement("img");
            img.alt = "";
            const src = item.src || "Unnamed app.png";
            img.src = /^data:image\/|^\.\/assets\//.test(src) ? src : "./assets/icons/" + encodeURIComponent(src);
            badge.append(img);
          }
          row.onclick = () => run(index);
          list.append(row);
        }
        mark();
      }
      form.onsubmit = (e2) => {
        e2.preventDefault();
        run(selection);
      };
      field.oninput = render;
      field.onkeydown = (e2) => {
        if (!["ArrowDown", "ArrowUp"].includes(e2.key) || !matches.length) return;
        e2.preventDefault();
        selection = (selection + (e2.key === "ArrowUp" ? -1 : 1) + matches.length) % matches.length;
        mark();
      };
      box.addEventListener("cancel", (e2) => {
        if (!confirm2.hidden) {
          e2.preventDefault();
          confirming(false);
        }
      });
      document.body.append(box);
      render();
      box.showModal();
      field.focus();
      if (guestFile) receive(guestFile);
      else if (command) {
        field.value = command;
        render();
        if (matches[0]?.terms.includes(normalize(command))) run(0);
      }
    }
    window.addEventListener("keydown", (e2) => {
      if (e2.ctrlKey && e2.shiftKey && e2.altKey && !e2.metaKey && (e2.code === "KeyR" || e2.key?.toLowerCase() === "r")) {
        e2.preventDefault();
        e2.stopImmediatePropagation();
        if (!e2.repeat) {
          if (!system.builtins().length && document.readyState !== "complete") window.AOS_RUNNER_PENDING = true;
          else open();
        }
      }
    }, true);
    function taskManager() {
      if (shell?.screen !== "desktop" || dialog?.open) return false;
      const task2 = system.get("os-program-taskmanager");
      if (!task2) return false;
      launchFile(task2);
      return true;
    }
    const launchable = /* @__PURE__ */ new Set([
      "files",
      "calculator",
      "notes",
      "settings",
      "store",
      "paint",
      "weba",
      "terminalapp",
      "taskmanager",
      "mediaview",
      "zipviewer",
      "minesweeper",
      "filedrop",
      "pet",
      "clock",
      "a-ai",
      "syssearch",
      "appuploader",
      "codeviewer"
    ]);
    function lookupApp(name) {
      if (shell?.screen !== "desktop" || !document.querySelector("main.desktop") || dialog?.open) return;
      const query = normalize(name);
      if (!query) return;
      const matches = system.programs().filter(({ file: file2, original, title: custom }) => {
        const id = file2.systemApp;
        if (!launchable.has(id) && !id?.startsWith("site-") && !file2.uploadId) return false;
        return [file2.name, id, original, custom].some((term) => normalize(term) === query);
      });
      if (matches.length !== 1) return;
      const { file } = matches[0];
      return { name: title(file.name), open: () => launchFile(file) };
    }
    window.AOS_CMD_RUNNER = { open, bind, taskManager, lookupApp, appEntries };
    window.dispatchEvent(new Event("aos-runner-installed"));
    window.addEventListener("load", () => {
      if (window.AOS_RUNNER_PENDING) {
        delete window.AOS_RUNNER_PENDING;
        open();
      }
    }, { once: true });
  }

  // uploader.js
  if (new URLSearchParams(location.search).get("aosLiveIso") !== "1" && !window.AOS_NATIVE_BRIDGE && document.documentElement.dataset.aosSurface === "desktop") install();
  function install() {
    const style = document.createElement("style");
    style.textContent = uploader_default;
    document.head.append(style);
    const notify = (message) => window.dispatchEvent(new CustomEvent("aos-notification", { detail: { message } }));
    const profile = () => localStorage.getItem("aos-profile") || "Person";
    const files2 = () => JSON.parse(localStorage.getItem("aos-files") || "[]");
    const isUpload = (item) => item?.type === "file" && /^web-upload-[a-f0-9-]{36}$/.test(item.uploadId);
    const lookup = (id) => system.get("os-upload-" + id);
    function looseApps(list) {
      const parents = new Map(list.map((item) => [item.id, item]));
      return list.filter((item) => {
        if (item.type !== "file" || item.systemApp || item.uploadId || item.protected || item.hidden || !/\.app$/i.test(item.name) || !/^\s*</.test(item.content) || item.parent === "os-apps-dir" || /^(?:os-|sysuser|hello-app)/i.test(item.id)) return false;
        let parent2 = item.parent;
        const seen = /* @__PURE__ */ new Set();
        while (parent2 && parent2 !== "root") {
          if (seen.has(parent2) || /^(?:trash|sysuser|os-root)$/i.test(parent2)) return false;
          seen.add(parent2);
          const folder = parents.get(parent2);
          if (!folder) break;
          if (folder.hidden || folder.protected || /^(?:SYSUSER|Trash)$|\.app$/i.test(folder.name)) return false;
          parent2 = folder.parent;
        }
        return true;
      });
    }
    const key = (id, user = profile()) => JSON.stringify([user, id]);
    let desktop, database;
    const archiveIcons = /* @__PURE__ */ new Map();
    let iconQueue = Promise.resolve();
    function icon(item) {
      if (!item) return;
      if (!isUpload(item)) return system.folderIcon(item.id);
      const id = key(item.uploadId);
      if (!archiveIcons.has(id) && (item.iconSource === "archive" || !item.iconSource && item.format === "WebOS")) {
        archiveIcons.set(id, null);
        iconQueue = iconQueue.then(async () => {
          const file = await data("files", "get", id);
          if (!file) return;
          const image = (await inspect(file)).icon;
          if (!image || key(item.uploadId) !== id || !lookup(item.uploadId)) return;
          archiveIcons.set(id, image);
          desktop.refresh();
        }).catch(() => {
        });
      }
      return archiveIcons.get(id) || (item.icon?.startsWith("data:image/") ? item.icon : void 0);
    }
    const system = window.AOS_SYSTEM_FILES = systemFiles({
      files: files2,
      notify,
      refresh: () => desktop.refresh(),
      openPage: (file) => desktop.launch({ name: file.name.slice(0, -4), domain: "local.app", aosUploader: file.id }),
      uploads: {
        get: (id) => data("files", "get", key(id)),
        put: (id, file, user) => data("files", "put", key(id, user), file)
      }
    });
    function db() {
      if (!database) database = new Promise((resolve, reject) => {
        const request = indexedDB.open("aos-web-uploads", 1);
        request.onupgradeneeded = () => {
          for (const name of ["files", "state"]) request.result.createObjectStore(name);
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
      return database;
    }
    async function data(store, operation, id, value) {
      if (window.AOS_GUEST) {
        const memory = window.AOS_GUEST.packages, key2 = store + ":" + id;
        if (operation === "put") return memory.set(key2, value);
        return memory[operation](key2);
      }
      const database2 = await db();
      return new Promise((resolve, reject) => {
        const tx = database2.transaction(store, operation === "get" ? "readonly" : "readwrite");
        const table = tx.objectStore(store);
        const request = operation === "put" ? table.put(value, id) : table[operation](id);
        tx.oncomplete = () => resolve(request.result);
        tx.onabort = () => reject(tx.error || Error("Browser storage is unavailable."));
      });
    }
    function position(list) {
      const used = Array.from(document.querySelectorAll(".desktop-files > button,.desk-shortcut,#aos-desktop-widgets-layer > div,.aos-home-search,.shelf"), (el) => el.getBoundingClientRect());
      for (const f of list) if (f.parent === "root" && f.x != null && f.y != null) used.push({ left: f.x, top: f.y, right: f.x + 82, bottom: f.y + 84 });
      for (let y = 100; y < innerHeight - 155; y += 98) for (let x = 18; x < innerWidth - 84; x += 92) {
        if (!used.some((r2) => x < r2.right && x + 82 > r2.left && y < r2.bottom && y + 84 > r2.top)) return { x, y };
      }
      throw Error("Make some space on your desktop and try again.");
    }
    async function upload(file) {
      if (/\.app$/i.test(file.name)) return add(file);
      const owner = profile();
      const scanner = window.AOS_SECURITY_API;
      if (!scanner?.dangerReason) throw Error("Wait for A-OS Security to finish starting.");
      const text = /^text\//i.test(file.type) || /\.(txt|md|csv|json|xml|html?|css|js|py|log|ini)$/i.test(file.name);
      const content = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(reader.error);
        reader.onload = () => resolve(reader.result);
        if (text) reader.readAsText(file);
        else reader.readAsDataURL(file);
      });
      if (profile() !== owner || !document.querySelector(".desktop")) throw Error("Sign in again to upload files.");
      const list = files2();
      const taken = new Set(list.filter((f) => f.parent === "root").map((f) => f.name.toLowerCase()));
      const original = file.name.replace(/[\\/\x00-\x1f]/g, "-");
      const dot = original.lastIndexOf(".");
      let name = original;
      for (let i2 = 2; taken.has(name.toLowerCase()); i2++)
        name = dot > 0 ? original.slice(0, dot) + " (" + i2 + ")" + original.slice(dot) : original + " (" + i2 + ")";
      const mime2 = file.type || (text ? "text/plain" : "application/octet-stream");
      const symbol = mime2.startsWith("image/") ? "Image.png" : mime2.startsWith("video/") ? "Video.png" : mime2.startsWith("audio/") ? "Music.png" : text ? "Text Editor.png" : "Downloads.png";
      const item = { name, content, mime: mime2, id: crypto.randomUUID(), type: "file", parent: "root", icon: symbol, size: file.size };
      const reason = scanner.dangerReason(item, "file");
      if (reason) throw Error("A-OS Security blocked this file. " + reason);
      Object.assign(item, position(list));
      system.save([...list, item]);
      notify(name + " added to Desktop");
    }
    async function add(file) {
      const user = profile();
      const parsed = await inspect(file);
      const uploadId = "web-upload-" + crypto.randomUUID();
      const id = key(uploadId, user);
      await data("files", "put", id, file);
      let name = file.name;
      try {
        if (profile() !== user || !document.querySelector(".desktop")) throw Error("Sign in again to add this app.");
        const list = files2();
        if (!system.active) throw Error("Restore /OS/Apps with Shift + Alt + A before uploading.");
        const used = new Set(list.filter((f) => f.parent === "root").map((f) => f.name.toLowerCase()));
        for (let i2 = 2; used.has(name.toLowerCase()); i2++) name = file.name.slice(0, -4) + " (" + i2 + ").app";
        const iconSource = !parsed.icon ? "default" : parsed.icon.length > 44e3 ? "archive" : "inline";
        if (iconSource === "archive") archiveIcons.set(id, parsed.icon);
        const item = {
          id: uploadId,
          uploadId,
          name,
          type: "file",
          parent: "root",
          mime: "application/x-aos-app",
          content: "aos-upload:" + uploadId,
          iconSource,
          icon: iconSource === "inline" ? parsed.icon : "Unnamed app.png",
          size: file.size,
          format: parsed.manifest ? "WebOS" : "A-OS",
          ...position(list)
        };
        localStorage.setItem("aos-files", JSON.stringify([...list, system.uploadFile(item, list), item]));
        if (!lookup(uploadId)) throw Error("A-OS Files could not save the app.");
      } catch (error) {
        archiveIcons.delete(id);
        await data("files", "delete", id);
        throw error;
      }
      desktop.refresh();
      window.dispatchEvent(new CustomEvent("aos-files-change"));
      notify(name + " added to Desktop");
      return name;
    }
    function launchFile(file) {
      if (system.handle(file)) return true;
      if (!isUpload(file) && file?.type === "file" && /\.app$/i.test(file.name) && looseApps(files2()).some((f) => f.id === file.id)) {
        desktop.launch({ name: file.name.slice(0, -4), domain: "local.app", aosUploader: "loose:" + file.id });
        return true;
      }
      if (!isUpload(file)) return false;
      if (!lookup(file.uploadId)) return system.unavailable(file.name);
      const name = file.name.replace(/\.app$/i, "");
      desktop.launch({ name, domain: "local.app", aosUploader: file.uploadId });
      return true;
    }
    function render(host) {
      host.innerHTML = '<div class="upload-panel"><div class="upload-main"><h1>.app Uploader</h1><p>Install A-OS and WebOS apps on your desktop.</p><div class="upload-drop"><img alt="" src="./assets/icons/App%20Uploader.svg"><strong>Drop an .app file here</strong><span>Up to 25 MB per app</span><button type="button" class="pick-app">Choose file</button><input type="file" data-aos-allowed-picker="true" accept=".app" hidden aria-label="Choose .app file"></div><p class="upload-status" role="status">Saved in this browser for your current profile.</p><button type="button" class="open-apps">Open /OS/Apps</button><h2>Uploaded apps</h2><div class="upload-list"></div></div></div>';
      const get = (s) => host.querySelector(s);
      const input = get("input"), pick = get(".pick-app"), pad = get(".upload-drop"), status = get(".upload-status");
      function showList() {
        const list = get(".upload-list");
        const all = files2();
        const items = all.filter((item) => isUpload(item) && item.parent === "os-apps-dir" && lookup(item.uploadId));
        list.replaceChildren();
        if (!items.length) list.textContent = "No apps uploaded yet.";
        for (const item of items.reverse()) {
          const row = document.createElement("div");
          const name = document.createElement("strong"), type = document.createElement("span");
          name.textContent = all.find((f) => f.id === item.uploadId)?.name || item.name;
          name.title = "/OS/Apps/" + item.name;
          type.textContent = item.format;
          const run2 = document.createElement("button"), save = document.createElement("button");
          run2.textContent = "Open";
          save.textContent = "Download";
          run2.onclick = () => launchFile(item);
          save.onclick = async () => {
            const file = await data("files", "get", key(item.uploadId));
            if (!file) {
              status.textContent = "Original file unavailable. Upload it again.";
              return;
            }
            const a = document.createElement("a");
            a.download = item.name;
            a.href = URL.createObjectURL(file);
            a.click();
            setTimeout(() => URL.revokeObjectURL(a.href), 3e4);
          };
          const logo = document.createElement("img");
          logo.src = icon(item) || "./assets/icons/Unnamed app.png";
          logo.alt = "";
          logo.width = logo.height = 28;
          row.append(logo, name, type, run2, save);
          list.append(row);
        }
      }
      async function upload2(file) {
        if (!file || pick.disabled) return;
        pick.disabled = true;
        status.textContent = "Checking app\u2026";
        status.removeAttribute("data-error");
        try {
          const name = await add(file);
          status.textContent = name + " added to Desktop. Double-click its icon to open it.";
          showList();
        } catch (error) {
          status.dataset.error = "true";
          status.textContent = error.message;
        } finally {
          pick.disabled = false;
          input.value = "";
        }
      }
      get(".open-apps").onclick = () => window.dispatchEvent(new CustomEvent("aos-files-navigate", { detail: { folder: "os-apps-dir" } }));
      pick.onclick = () => input.click();
      input.onchange = () => upload2(input.files[0]);
      pad.ondragover = (e2) => {
        e2.preventDefault();
        e2.stopPropagation();
        pad.classList.add("hover");
      };
      pad.ondragleave = () => pad.classList.remove("hover");
      pad.ondrop = (e2) => {
        e2.preventDefault();
        e2.stopPropagation();
        pad.classList.remove("hover");
        upload2(e2.dataTransfer.files[0]);
      };
      showList();
    }
    const frames = /* @__PURE__ */ new WeakMap();
    window.addEventListener("message", (event) => {
      if (event.data?.type !== "aos-upload-ready" || !event.ports[0]) return;
      const record = frames.get(event.source);
      if (!record || record.connected || event.origin !== "null") return;
      record.connected = true;
      const port = event.ports[0];
      port.onmessage = ({ data: msg }) => {
        if (!record.host.isConnected || profile() !== record.user) {
          port.close();
          return;
        }
        if (window.AOS_APP_ACTIONS?.handle(record.frame, msg, (target) => {
          const { app, user, id } = record;
          openPackagePage(app.resources, app.entry, target, async (frame, entry) => {
            const initial = await data("state", "get", id) || [];
            if (!frame.isConnected || profile() !== user) return;
            const page = { ...app, entry, html: new TextDecoder().decode(app.resources.get(entry)) };
            frames.set(frame.contentWindow, { host: frame, frame, user, id, app: page });
            frame.srcdoc = makePage(page, initial);
          });
        })) return;
        if (msg?.runner === true && record.host.contains(document.activeElement)) {
          window.AOS_CMD_RUNNER.open();
          return;
        }
        if (msg?.close === true) {
          record.host.closest(".system-window")?.querySelector('button[title="Close"],button[aria-label="Close"]')?.click();
          return;
        }
        if (!Array.isArray(msg?.data) || msg.data.length > 8192 || !msg.data.every((pair) => Array.isArray(pair) && pair.length === 2 && pair.every((v) => typeof v === "string"))) return;
        if (JSON.stringify(msg.data).length > 45e5) return;
        if (record.calculator) {
          try {
            system.calculatorIcon(new Map(msg.data).get("calculator-icon"));
          } catch (error) {
            notify(error.message);
          }
        }
        data("state", "put", record.id, msg.data).catch(() => notify("Browser storage is full. App changes could not be saved."));
      };
    });
    async function run(host, uploadId) {
      const user = profile(), id = key(uploadId, user);
      host.textContent = "Checking app\u2026";
      const uploaded = uploadId.startsWith("web-upload-");
      const loose = uploadId.startsWith("loose:");
      const item = loose ? looseApps(files2()).find((f) => f.id === uploadId.slice(6)) : uploaded ? lookup(uploadId) : system.get(uploadId);
      if (!item) throw Error("The app is missing from /OS/Apps.");
      const file = uploaded ? await data("files", "get", id) : new File([item.content], item.name);
      if (!file) throw Error("This app is unavailable in this profile. Upload the original file again.");
      const app = await inspect(file);
      const manifest = app.resources?.get("manifest.json");
      if (uploaded && manifest && window.AOS_MARKET) {
        const meta = JSON.parse(new TextDecoder().decode(manifest));
        if (meta.window && meta.description && meta.icon && Array.isArray(meta.permissions) && meta.permissions.every((p) => ["file-saving", "file-control", "app-control", "pc-control"].includes(p))) {
          return window.AOS_MARKET.upload(host, file, uploadId);
        }
      }
      await resolveImages(app);
      const initial = await data("state", "get", id) || [];
      const calculator = uploadId === "os-program-calculator";
      if (calculator) initial.push(["calculator-icon", String(system.calculatorIndex())]);
      if (!host.isConnected || profile() !== user || !(loose ? looseApps(files2()).some((f) => f.id === item.id) : system.get(item.id))) return;
      const frame = document.createElement("iframe");
      frame.setAttribute("sandbox", "allow-scripts");
      frame.referrerPolicy = "no-referrer";
      frame.title = file.name;
      frame.srcdoc = makePage(app, initial);
      host.replaceChildren(frame);
      frames.set(frame.contentWindow, { host, user, id, calculator, frame, app });
      if (calculator) {
        frame.addEventListener("load", () => {
          if (host.isConnected) frame.focus();
        }, { once: true });
      }
    }
    async function resolveImages(app) {
      const paths = new Set(app.html.match(/\/OS\/Images\/[^"'<>\r\n)]+/gi) || []);
      if (paths.size > 64) throw Error("Too many image references in this app.");
      let remaining = 25 * 1024 * 1024;
      for (const path of paths) {
        const src = system.fromOS(path.slice(11));
        if (!src) continue;
        const response = await fetch(src).catch((error) => {
          if (!window.AOS_GUEST) throw error;
          return null;
        });
        if (!response) {
          app.html = app.html.replaceAll(path, "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=");
          continue;
        }
        if (!response.ok) continue;
        const blob = await response.blob();
        if (!blob.type.startsWith("image/")) continue;
        remaining -= blob.size;
        if (remaining < 0) throw Error("The app's images are too large.");
        const url = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = () => reject(reader.error);
          reader.readAsDataURL(blob);
        });
        app.html = app.html.replaceAll(path, () => url);
      }
    }
    installRunner({ system, files: files2, upload, launchFile, profile, icon, looseApps });
    window.AOS_APP_UPLOADER = {
      icon,
      windowIcon: (site) => site?.aosUploader ? icon(lookup(site.aosUploader)) : system.folderIcon(site?.folderId),
      bind(controls) {
        desktop = controls;
      },
      open() {
        desktop.launch({ name: ".app Uploader", domain: "local.app", aosUploader: "picker" });
      },
      launchFile,
      mount(host) {
        if (!host || host.dataset.ready) return;
        host.dataset.ready = "true";
        const id = host.dataset.uploadId;
        if (id === "picker") render(host);
        else run(host, id).catch((error) => {
          host.textContent = error.message;
        });
      }
    };
  }
})();
