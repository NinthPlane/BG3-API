### Description

Thrown when hireling customization is cancelled by the `_Player`.

### Full Definitions

`event HenchmanAborted((CHARACTER)_Player)`

### Example(s)

```
IF
HenchmanAborted(_Player)
THEN
ClearFlag(_State_CCmutex,NULL_00000000-0000-0000-0000-000000000000,0);
PROC_PlayerSlot_Free();
PROC_Hirelings_Refund(_Player);
```

### See Also

- [StartHenchmen](../Calls/StartHenchmen.md)
- [HenchmanSelected](HenchmanSelected.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+HenchmanAborted)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=HenchmanAborted)
- [Source](https://docs.baldursgate3.game/index.php?title=HenchmanAborted)
