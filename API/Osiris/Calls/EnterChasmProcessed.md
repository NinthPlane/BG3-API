### Description

This call is required if it’s required to override/extend on a default logic of processing the falling into chasm.

If it’s called with `_HandledInStory` equaling `1`, the default logic is not going to be processed.

### Further Information

Call needs to happen with `_HandledInStory` equaling `0` to get processed, but usually it’s handled in a last goal to allow all the override logic to happen before that.

### Full Definitions

`call EnterChasmProcessed((GUIDSTRING)_Object, (INTEGER)_HandledInStory)`

### Example(s)

```
IF
EnteredChasm(_Entity,_,_Chasm,_X,_Y,_Z)
AND
NOT DB_PermaDefeated(_Entity)
AND
QRY_GLO_Chasms_HasChasmImmunity(_Entity,_Chasm)
AND
DB_QRY_RTN_GLO_ChasmReturnType((INTEGER)_ChasmReturnType)
THEN
EnterChasmProcessed(_Entity,1);
DB_GLO_Chasms_EnterChasmProcessed((GUIDSTRING)_Entity);
TeleportToPosition(_Entity,_X,_Y,_Z,"",0,0,0,0,1);
PROC_GLO_Chasms_RecoverFromChasm((GUIDSTRING)_Entity,_ChasmReturnType);
NOT DB_QRY_RTN_GLO_ChasmReturnType(_ChasmReturnType);
```

### See Also

- [EnteredChasm](../Events/EnteredChasm.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+EnterChasmProcessed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=EnterChasmProcessed)
- [Source](https://docs.baldursgate3.game/index.php?title=EnterChasmProcessed)
