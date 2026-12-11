### Description

Returns whether `_Flag` is currently set on `_Object` (a character or an item).

### Full Definitions

`query GetFlag((FLAG)_Flag, (GUIDSTRING)_Object, [out](INTEGER)_FlagState)`

### Example(s)

```
PROC
PROC_Hirelings_CheckDecreaseInCampCounter((CHARACTER)_Hireling)
AND
GetFlag(_Hireling_State_InCamp, _Hireling, 1)
THEN
PROC_DecreaseCounter("Hirelings_InCamp_Count");
```

### See Also

- [FlagSet](../Events/FlagSet.md)
- [FlagCleared](../Events/FlagCleared.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetFlag)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetFlag)
- [Source](https://docs.baldursgate3.game/index.php?title=GetFlag)
