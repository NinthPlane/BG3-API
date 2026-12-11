### Description

Thrown when a voicebark fails to find characters and an AD for the voicebark called `_Bark`.

### Full Definitions

`event VoiceBarkFailed((VOICEBARKRESOURCE)_Bark)`

### Example(s)

```
IF
VoiceBarkFailed((VOICEBARKRESOURCE)CAMP_RestReminder_VB)
THEN
PROC_CAMP_ResetRestReminder();
```

### See Also

- [VoiceBarkStarted](VoiceBarkStarted.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+VoiceBarkFailed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=VoiceBarkFailed)
- [Source](https://docs.baldursgate3.game/index.php?title=VoiceBarkFailed)
