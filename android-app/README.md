# 奈施特营销工作站 Android 演示版

使用 Capacitor 7 包装营销工作站。Android 6 及以上可安装，实际体验依赖设备 WebView 版本。

## 构建

需要 Node.js 20 或更新版本、JDK 21、Android SDK 35 和 Gradle 所需组件。

1. 在本目录运行 `npm ci`。
2. 运行 `node sync-web.cjs`。
3. 运行 `npx cap sync android`。
4. 进入 android 目录，Windows 执行 `gradlew.bat assembleDebug`，其他系统执行 `./gradlew assembleDebug`。
5. APK 位于 `android/app/build/outputs/apk/debug/app-debug.apk`。

应用内数据保存在本机。视频本地生成依赖 WebView 的 Canvas 和 MediaRecorder 支持。国内视频模型通过企业服务接口接入，具体协议见营销站 README。

此构建为调试签名演示包。正式发行需要配置企业签名、版本管理和真机验收。
