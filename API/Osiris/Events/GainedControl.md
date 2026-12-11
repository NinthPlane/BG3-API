### Description

An event that indicates that the player has gained control over the `_Target` character.

### Full Definitions

`event GainedControl((CHARACTER)_Target)`

### Example(s)

```
IF
GainedControl(_Scratch)
AND
DB_CourierDog_IsFetching(_Player, _Scratch, _ThrownObject)
THEN
PROC_CourierDog_ClearFetch(_Player, _Scratch, _ThrownObject, 0);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GainedControl)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GainedControl)
- [Source](https://docs.baldursgate3.game/index.php?title=GainedControl)
