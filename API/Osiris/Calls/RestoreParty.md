### Description

Calls a restore on `_Character`.

### Further Information

- Restores all of the resources and breaks concentration on the character.

### Full Definitions

`call RestoreParty((CHARACTER)_Character)`

### Example(s)

```
PROC
PROC_ShadowheartRecruitmentInit()
AND
DB_State_Current(_Player_ShadowHeart,"Recruitment","BEACH")
AND
NOT DB_Dead(_Player_ShadowHeart)
THEN
RestoreParty(_Player_ShadowHeart);
```

### See Also

- [RestorePartyFinished](../Events/RestorePartyFinished.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RestoreParty)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RestoreParty)
- [Source](https://docs.baldursgate3.game/index.php?title=RestoreParty)
