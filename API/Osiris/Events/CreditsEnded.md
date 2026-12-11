### Description

An event that fires when the credits have finished rolling.

### Full Definitions

`event CreditsEnded()`

### Example(s)

```
IF
CreditsEnded()
AND
NOT DB_IsEditor(1)
AND
QRY_OnlyOnce("CreditsClosed")
THEN
DB_SceneStarted(1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CreditsEnded)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CreditsEnded)
- [Source](https://docs.baldursgate3.game/index.php?title=CreditsEnded)
