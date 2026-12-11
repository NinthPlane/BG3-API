### Description

Creates an instance of the root template defined by `_TemplateId` (in *<root template name>\_<root template UUID>* format) at (`_X, _Y, _Z`). Currently, only characters and items are supported.

If the created object is a character, then

- if `_Temporary` is **1**, the character will be a temporary one. A temporary character's corpse is not saved, which is useful to avoid very large save file sizes if it is used to spawn large numbers of characters.
- if `_PlaySpawn` is **1**, the character's default spawn animation will be played.

For other object types the above two parameters are ignored.

If `_SpawnFinishEvent` is not an empty string, this event will be sent once the object has spawned. This works for all object types, and independently of whether or not the spawn animation gets played (but if one is played, it will only be sent once the animation finishes).

Return Values:

- **Success/Failure**: Fails if `_TemplateId` is not a character or item template or does not exist.
  - In case of characters, also fails if no valid AI-grid position can be found within 5 metres of the specified position.
- `_CreatedObject`: The created object.

### Full Definitions

`query CreateAt((GUIDSTRING)_TemplateId, (REAL)_X, (REAL)_Y, (REAL)_Z, (INTEGER)_Temporary, (INTEGER)_PlaySpawn, (STRING)_SpawnFinishEvent, [out](GUIDSTRING)_CreatedObject)`

### Example(s)

```
PROC
PROC_GLO_PartyMembers_TransferInventoryToPlayer((CHARACTER)_Companion,(CHARACTER)_Player, (STRING)_Reason)
AND
GetPosition(_Player,_X,_Y,_Z)
AND
CreateAt(_LOOT_GEN_Backpack_A,_X,_Y,_Z,0,0,"",_BackPack)
THEN
DB_CompanionLeavingBackPack(_Companion,_Player,(ITEM)_BackPack);
MoveAllItemsTo(_Companion,_BackPack, 0, 0, 1, 0);
MoveAllStoryItemsTo(_Companion,_BackPack,1,1);
ToInventory(_BackPack,_Player);
PROC_GLO_PartyMembers_ShowPermanentLeaveMessage(_Player,_Reason);
```

### See Also

- [CreateAtObject](CreateAtObject.md)
- [CreateOutOfSightAtDirection](CreateOutOfSightAtDirection.md)
- [CreateOutOfSightAtDirectionFromObject](CreateOutOfSightAtDirectionFromObject.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CreateAt)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CreateAt)
- [Source](https://docs.baldursgate3.game/index.php?title=CreateAt)
