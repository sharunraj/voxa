# Voxa: free voice dictation for Windows

**Hold a key. Speak. Let go.** Clean text lands wherever your cursor is.
Use it for essays, code, and talking to your AI. You speak about 3x faster than you type.

## [⬇ Download for Windows](../../releases/latest)

Click the link, then download the **Voxa-Setup** `.exe` under *Assets*.

## Features

Hold to talk · Hands-free (double-tap to lock) · Auto clean-up · Backtrack ("2, actually 3") · Smart lists · Voice commands ("new line", "press enter") · Command Mode ("Hey Voxa, make this formal") · Auto style (picks Prompt, Email, Chat or Notes from the app you dictate into, the window title never leaves your PC) · Dictionary · Snippets · Any language · Mic picker · Usage bar (in Settings)

## Setup (2 minutes)

1. **Run the installer.** Voxa opens when it's done and adds desktop and Start menu shortcuts.
   If Windows shows a blue warning, click **More info**, then **Run anyway**. It shows because the app isn't code-signed.
2. **Paste a free Groq key** into Settings. Get one at [console.groq.com/keys](https://console.groq.com/keys).
3. **Pick your talk key.** Click the Talk key box and press the key you want. That key stops typing while it's bound, so choose one you never use.
4. **Hold the key, speak, release.** Your text pastes at the blinking cursor in any app.

Closing the window keeps Voxa running in the system tray. Right-click the tray icon to quit.

## Privacy

Voxa runs on your PC. Audio is sent to Groq to be transcribed, and the text is sent there for clean-up, along with your dictionary words. Command Mode also sends the text you've selected. All of it uses your own key. Your history and settings stay on your PC.

## Build it yourself

```
npm install
npm start          # run
npm run dist       # build (run on Windows)
```
