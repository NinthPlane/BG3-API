### Description

Returns whether `_Target` is currently under the influence of `_Status`.

### Full Definitions

`query HasActiveStatus((GUIDSTRING)_Target, (STRING)_Status, [out](INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_FlagReactionAfterDialog(_Player, _Event_GiveBuff)
AND
HasActiveStatus(_Player, "SHA_ALTAR_BUFF", 0)
THEN
ApplyStatus(_Player, "SHA_ALTAR_BUFF", -1.0, 1);
```

### See Also

- [HasAppliedStatus](HasAppliedStatus.md)
- [HasActiveStatusWithGroup](HasActiveStatusWithGroup.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+HasActiveStatus)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=HasActiveStatus)
- [Source](https://docs.baldursgate3.game/index.php?title=HasActiveStatus)
