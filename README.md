# Chinese by Ear · Lesson 01

第一课英文音频复习网页，适合 GitHub Pages。无需安装软件、无需构建。

## 先在电脑上看

双击 `index.html`，用浏览器打开即可。也可以在 Codex 的本地预览中查看。

- 三部分：Vocabulary、Grammar、Practice。
- 简洁词汇表：中文、拼音、英文和发音。
- 拼音、英文可以分别切换为模糊状态，复习时仍保留表格布局。
- 情景与复习题直接列出，每题答案默认隐藏，点击可展开或收起。
- 语法解释：你与您、们的用法、变调。
- 顶部播放器直接播放完整的第一课录音，并支持暂停、拖动进度、调节音量，以及跳过开头直接前往 1:20。
- 课程栏可收起或展开，页面会记住用户上次的选择。
- 词汇扬声器播放教师录制的 WAV 文件；中文练习答案也使用同一套录音。

## 不用命令行，发布到 GitHub Pages

### 1. 建一个仓库

1. 登录 https://github.com 。没有账户则先注册。
2. 点右上角 **+ → New repository**。
3. Repository name 填 `chinese-by-ear`。
4. 选择 **Public**。免费个人账户可用公开仓库开启 Pages。
5. 勾选 **Add README**，点击 **Create repository**。

### 2. 上传网页

1. 进入新仓库的 **Code** 页面。
2. 点 **Add file → Upload files**。
3. 打开电脑上的 `lesson01-site` 文件夹，上传**里面的文件**，不要把整个外层文件夹作为一层目录上传，也不要上传 ZIP 压缩包。
4. 至少上传这四个文件：`index.html`、`styles.css`、`app.js`、`config.js`。可一并上传本 README。
5. 页面底部点击 **Commit changes**，保存到 `main`。

检查：仓库 Code 首页应该直接看见 `index.html`，而不是要先点进 `lesson01-site` 才看见它。

本地还包含 `.nojekyll` 空文件，可一起上传。它在 Finder 中可能隐藏；这个简单网页不依赖它也可正常发布。

### 3. 开启 Pages

1. 点仓库 **Settings**。
2. 点左侧 **Pages**。
3. **Build and deployment → Source** 选择 **Deploy from a branch**。
4. **Branch** 选择 **main**，文件夹选择 **/(root)**。
5. 点击 **Save**。
6. 等几分钟，再回到 Pages 页面点 **Visit site**。官方说明发布可能需要最多约 10 分钟。

网址格式为：`https://你的GitHub用户名.github.io/chinese-by-ear/`。

### 4. 以后更新内容

重新进入仓库的 **Add file → Upload files**，上传改好的同名文件，点击 **Commit changes** 即可。Pages 会自动重新发布。

## 更换正式课程录音

1. 把新录音导出为 MP3，命名为 `lesson-01.mp3`。
2. 用新文件替换本网站 `assets` 文件夹中的同名文件。
3. `config.js` 已经使用以下地址，无需再次修改：

```js
window.LESSON_AUDIO = "./assets/lesson-01.mp3";
```

4. 上传新的 `assets/lesson-01.mp3` 后，GitHub Pages 会自动重新发布。

如果录音超过 GitHub 网页单文件上传限制（25 MiB），先导出较小的 MP3，或用 Git 客户端上传。没有音频文件时，不要提前修改配置，否则播放器会提示加载失败。

## 常见情况

- **404**：确认 Pages 使用 `main` 和 `/(root)`，`index.html` 在仓库顶层，并等发布完成。
- **样式丢失**：确认 `styles.css` 与 `index.html` 在同一层且文件名完全一致。
- **词汇或练习不显示**：确认 `app.js` 已上传，浏览器允许 JavaScript。
- **音频不能播放**：确认 `config.js` 路径、音频文件名大小写和实际位置一致。
- **短语扬声器无声音**：确认 `assets/words` 中的 WAV 文件已经上传，并且文件名与 `app.js` 中一致。

## 第二课

第二课页面是 `lesson-02.html`，第一课与第二课可以通过课程栏互相切换。第一课继续使用原来的内容与录音。

- 单词表：15 个词语，以及五个补充国家名。
- 三段课本对话：逐字对齐拼音，英文译文可隐藏，每句都预留单独播放按钮。
- 每段对话支持整段播放；也可以把所有逐句录音按顺序连续播放。
- 四组语言点、变调提示，以及十道可展开答案的练习。
- 未录制的音频明确标记为 coming soon，播放按钮禁用，不会自动请求不存在的音频。

### 添加第二课录音

已接入 2026-10-30 录制的 15 个词语、5 个国家名、10 句课本对话和补充回应“没事”，共 31 条 WAV 录音。三段对话均支持逐句播放和按顺序连续播放整段，相关练习答案也可播放。整课讲解录音仍待补充。

只使用教师自己的录音。在 `assets/lesson-02/` 内放置录音，然后编辑 `lesson-02-config.js` 中的音频地址。录音清单另存于项目的 `第二课/复习网页/` 文件夹，可直接导入已有的单词录音工具。

例如，单词和逐句音频可配置为：

```js
clips: {
  "word-01": "./assets/lesson-02/word-01.wav",
  "dialogue-01-line-01": "./assets/lesson-02/dialogue-01-line-01.wav",
  "dialogue-01-line-02": "./assets/lesson-02/dialogue-01-line-02.wav"
}
```

某段对话的逐句录音全部配置后，整段播放按钮会自动启用。也可以只提供一份整段录音并标记每句的起止时间，整段播放会高亮当前句，单句播放会停在该句末尾：

```js
dialogues: {
  "dialogue-01": {
    src: "./assets/lesson-02/dialogue-01.wav",
    cues: [{start: 0, end: 2.8}, {start: 3.1, end: 5.4}]
  }
}
```

上面的时间只是格式示例，请按实际录音填写。完整课程录音地址填在 `fullLesson`，留空时播放器不会显示。单词、对话、练习和完整课程录音不会同时播放。

上传第二课时，需要同时更新 `index.html`，并添加 `lesson-02.html`、`lesson-02.css`、`lesson-02.js`、`lesson-02-data.js`、`lesson-02-config.js` 和 `assets/lesson-02/` 内的录音。原有 `styles.css` 继续共用。

## 文件分工

| 文件 | 用途 |
|---|---|
| `index.html` | 页面内容和结构 |
| `styles.css` | 颜色、字体、手机排版 |
| `app.js` | 词汇、练习及交互 |
| `config.js` | 正式课程录音的地址 |
| `assets/` | 存放录音等网站素材 |

本文件夹是完整的发布范围，不需要上传上一级的课本 PDF、教学脚本、课件或图片。

## 官方参考

- [创建 GitHub Pages 网站](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
- [设置发布分支](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [向仓库添加文件](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)
