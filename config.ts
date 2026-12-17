import { generateDeploymentConfig, loadEncryptedConfig } from "scripts";
import { SKINS } from "./skins";

const config = generateDeploymentConfig("debug");

config.git = {
  content_repo: "https://github.com/IDEMSInternational/app-debug-content.git",
  content_tag_latest: "1.12.11",
};

config.api.db_name = "debug"

config.google_drive = {
  sheets_folders: [
    { id: "1YcG0GDJME1Ds1UzwXcEmo97Ckb5tnUWc", name: "Debug Sheets" },
    // Published as a remote content pack, see the debug_remote_content page
    { id: "1f3cRJF452MEjhoa-XrU0FCihRlaczz9K", name: "debug_remote_content_pack", remote: true },
  ],
  assets_folders: [{ id: "1bnGPB70wPp9hzVOpT4LkPX9h3FwIrqfs", name: "Debug Assets" },
  { id: "19Kbwidpb_nOKpJAuRCkVLpAzWbKPzNm1", name: "debug_asset_pack_1", remote: true },
  // Asset pack 2 intentionally contains very large assets, exclude by default
 // { id: "1PzkkcEFLcYBBGnY4l33POXVaRr8tpSYI", name: "debug_asset_pack_2", remote: true },
  // Asset pack 3 intentionally contains a very large number of small assets, exclude by default
 // { id: "1cJy4shN2zZCglhgz_OJ8pEZNKqJYcTbU", name: "debug_asset_pack_3", remote: true },

  ],
};

config.canto = {
  url: "https://parentingforlifelonghealth.canto.com",
  sourceFolders: [{ id: "V0DQB", name: "Debug Canto Assets" }],
  ...loadEncryptedConfig("canto.json"),
}

config.web.favicon_asset = "images/icons/favicon.svg";

// set supabase config if decrypted values available
// TODO - should supabase match general config and additional settings
const supabaseConfig = loadEncryptedConfig("supabaseConfig.json");
config.supabase = { ...supabaseConfig, enabled: supabaseConfig ? true : false };

config.firebase = {
  config: loadEncryptedConfig('firebase.json'),
  crashlytics: { enabled: true },

  // Enable appCheck with site key generated from google cloud console (debug project)
  appCheck: { recaptchaEnterpriseSiteKey: '6LdLYakrAAAAAGW1eU7MAPdsMUIwxYk4y3LqxiVO' },

  // Configure firebase functions region
  // NOTE - not strictly required (default is us-central1), but would need change if project deploys functions to different region
  functions: {
    region: 'us-central1'
  }
}

config.remote_functions = {
  provider: 'firebase'
}

config.remote_assets = {
  provider: "firebase",
  bucketName: "debug",
  folderName: "remote_assets",
};

// Content packs from the remote sheets_folders entries, see the debug_remote_content page
config.remote_content = {
  provider: "firebase",
  folderName: "remote_content",
};

config.error_logging = {
  dsn: "https://69ccfba168f04b848cdd96ac066d01b5@app.glitchtip.com/2438",
};

config.android = {
  app_id: 'international.idems.debug_app',
  app_name: 'Debug App',
  logo_asset_path: "./app_data/assets/android/icon-foreground.png",
  // splash_asset_path: "./app_data/assets/android/splash.png",
  // icon_asset_path: "./app_data/assets/android/icon.png",
  // icon_asset_foreground_path: "./app_data/assets/android/icon-foreground.png",
  // icon_asset_background_path: "./app_data/assets/android/icon-background.png",
  zoom_enabled: true
}

config.analytics = {
  enabled: true,
  provider: 'matomo',
  siteId: 2,
  endpoint: "https://apps-server.idems.international/analytics"
}

config.ios = {
  app_id: "international.idems.debug-app",
  app_name: "Debug App",
  zoom_enabled: true,
  logo_asset_path: "./app_data/assets/android/icon-foreground.png",
  // logo_background_color: ""
}

// To reduce app size, exclude large assets
config.app_data.assets_filter_function = (fileEntry) =>
  !(fileEntry.relativePath.startsWith("video/") || fileEntry.relativePath.startsWith("map_data/"));


// Override any app constants here
config.app_config.APP_HEADER_DEFAULTS.title = "Debug App";
config.app_config.APP_HEADER_DEFAULTS.collapse = true;
config.app_config.APP_HEADER_DEFAULTS.background = "primary";
config.app_config.APP_HEADER_DEFAULTS.variant = "default";

config.app_config.APP_FOOTER_DEFAULTS.template = "feat_footer"

config.app_config.APP_SIDEMENU_DEFAULTS.title = "Debug App";

config.app_config.APP_SKINS.defaultSkinName = SKINS.defaultSkin.name
config.app_config.APP_SKINS.available = [SKINS.defaultSkin, SKINS.debug]

config.app_config.APP_THEMES.available = [
  "default",
  "ae_app",
  "early_family_math",
  "pfr",
  "plh_facilitator_cw",
  "plh_facilitator_mx",
  "plh_facilitator_my",
  "plh_facilitator_ph",
  "plh_kids_kw",
  "plh_kids_teens_mx",
  "plh_kids_teens_my",
  "plh_kids_teens_pa",
  "plh_kids_teens_za",
  "plh_kids_tz",
  "professional",
]
config.app_config.APP_THEMES.defaultThemeName = "default"

config.app_config.TASKS.enabled = true
config.app_config.TASKS.taskGroupsListName = "feat_task_groups"

config.app_config.APP_UPDATES.enabled = true
config.app_config.APP_UPDATES.completeUpdateTemplate = "app_update_complete"

config.auth = {
  provider: 'firebase',
  /** uncomment if testing enforce login */
  // enforceLoginTemplate: "example_google_auth",
}

config.app_config.APP_LANGUAGES_META = {
  en_rtl: { rtl: true },
  kw_ar: { rtl: true }
}

export default config;

