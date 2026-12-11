### Description

Checks if the character has a defined Anubis tree.

Parameters:

- `_Character`: character whom to check
- `_AnubisEnabled`: returns **1** if the character has an Anubis tree and **0** if they don’t.

### Further Information

Typically used to check if the character’s Anubis tree has crashed.

### Full Definitions

`query AnubisGetIsEnabled((GUIDSTRING)_Object, [out](INTEGER)_AnubisEnabled)`

### Example(s)

```
IF
SavegameLoaded(_Major, _Minor, _Revision, _Build)
AND
QRY_VersionIsOlderThan(_Major, _Minor, _Revision, _Build, 4, 0, 8, 500)
AND
DB_JoinedParty(_PartyMember)
AND
AnubisGetIsEnabled(_PartyMember,0)
THEN
PROC_SavegamePatches_RestoreAnubisConfig(_PartyMember);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AnubisGetIsEnabled)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=AnubisGetIsEnabled)
- [Source](https://docs.baldursgate3.game/index.php?title=AnubisGetIsEnabled)
