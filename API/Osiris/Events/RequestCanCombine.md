### Description

This event is called much like event Combined, except rather than being called on success, it is called when the player attempts to press the “Combine” button when trying to combine items together.

### Full Definitions

`event RequestCanCombine((CHARACTER)_Character, (ITEM)_Item_1, (ITEM)_Item_2, (ITEM)_Item_3, (ITEM)_Item_4, (ITEM)_Item_5, (INTEGER)_RequestID)`

### Example(s)

```
IF
RequestCanCombine(_Player,_OskarInteractableEasel,_WrongItem,_,_,_,_RequestID)
AND
DB_AtelierSpeakingPortraits((ITEM)_WrongItem,_,_OriginalPos)
AND
_WrongItem != _OskarPortrait
AND
CreateAtObject((CHARACTERROOT)_Nurse_NoXP,_WrongPortrait_EnemyLocation,0,1,"",1,_Enemy)
AND
GetPosition(_WrongPortrait_EnemyLocation,_X,_Y,_Z)
AND
FindValidPosition(_X,_Y,_Z,15.0, _Enemy, 1,_XF,_YF,_ZF)
THEN
TeleportToPosition(_Enemy,_XF,_YF,_ZF, "TeleportedWrongPortraitEnemy",0,0,0,0,1);
TeleportTo(_WrongItem,_OriginalPos,"TeleportedWrongPortrait",0,0,0,0,0);
DB_ConnectedEnemyPortrait(_WrongItem, _Enemy);
```

### See Also

- [Combined](Combined.md)
- [TemplatesCombined](TemplatesCombined.md)
- [StoppedCombining](StoppedCombining.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RequestCanCombine)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RequestCanCombine)
- [Source](https://docs.baldursgate3.game/index.php?title=RequestCanCombine)
