### Description

Thrown when entering character creation to prepare a `_Hireling` for `_Player`.

### Full Definitions

`event HenchmanSelected((CHARACTER)_Player, (CHARACTER)_Hireling)`

### Example(s)

```
IF
HenchmanSelected(_Avatar,_Hireling)
THEN
PROC_PlayerSlot_Free();
DB_OriginInPartyDialog(_Hireling,_Hireling);
DB_OriginNPCAlignment(_Hireling,_Hirelings);
DB_GLO_PartyMembers_OriginalAlignment(_Hireling,_Hirelings);
PROC_Hirelings_Hire(_Hireling,_Avatar);
ApplyStatus(_Hireling,"HIRELING_APPEAR",1.0,1,NULL_00000000-0000-0000-0000-000000000000);
```

### See Also

- [StartHenchmen](../Calls/StartHenchmen.md)
- [HenchmanAborted](HenchmanAborted.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+HenchmanSelected)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=HenchmanSelected)
- [Source](https://docs.baldursgate3.game/index.php?title=HenchmanSelected)
