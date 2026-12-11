### Description

Stops a **world timeline** dialog instance with an ID `_DialogID`.

### Further Information

- In order to find dialog’s ID by dialog’s name, a database `DB_DialogName` can be used. Note, that multiple instances of the same dialog can be played at the same time.

### Full Definitions

`call StopWorldTimeline((INTEGER)_DialogID)`

### Example(s)

```
PROC
PROC_COL_KethericShowdown_Init()
AND
DB_DialogName((DIALOGRESOURCE)_FloatingNautiloids, _DialogId)
THEN
StopWorldTimeline(_DialogId);
```

### See Also

- [StartWorldTimeline](../Queries/StartWorldTimeline.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+StopWorldTimeline)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=StopWorldTimeline)
- [Source](https://docs.baldursgate3.game/index.php?title=StopWorldTimeline)
