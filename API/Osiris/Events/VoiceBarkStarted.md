### Description

Thrown when a voicebark succeeds in finding characters and an AD for the voicebark called `_Bark`.

### Full Definitions

`event VoiceBarkStarted((VOICEBARKRESOURCE)_Bark, (INTEGER)_InstanceID)`

### Example(s)

```
IF
VoiceBarkStarted(_VBSkeleton, _)
THEN
PROC_TriggerUnregisterForPlayers((TRIGGER)_VBSkeletonArea);
```

### See Also

- [VoiceBarkFailed](VoiceBarkFailed.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+VoiceBarkStarted)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=VoiceBarkStarted)
- [Source](https://docs.baldursgate3.game/index.php?title=VoiceBarkStarted)
