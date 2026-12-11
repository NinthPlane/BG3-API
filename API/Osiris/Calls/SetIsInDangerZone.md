### Description

Sets the `_Character` to be `_IsInDangerZone`.

### Further Information

`_IsInDangerZone`

- 1: True (Is danger zone)
- 0: False (Is not in danger zone)

Be cautious in using this as it prevents the player from using a lot of functionality like long rest.

### Full Definitions

`call SetIsInDangerZone((CHARACTER)_Character, (INTEGER)_IsInDangerZone)`

### Example(s)

```
PROC
PROC_DangerZone_Dirty((CHARACTER)_Player)
AND
NOT DB_InDangerZone(_Player,_)
THEN
SetIsInDangerZone(_Player,0);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetIsInDangerZone)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetIsInDangerZone)
- [Source](https://docs.baldursgate3.game/index.php?title=SetIsInDangerZone)
