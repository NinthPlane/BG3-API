
### Full Definitions

`query StartDialog_Internal((DIALOGRESOURCE)_Dialog, (INTEGER)_AllowAttack, (GUIDSTRING)_Speaker1, (GUIDSTRING)_Speaker2, (GUIDSTRING)_Speaker3, (GUIDSTRING)_Speaker4, (GUIDSTRING)_Speaker5, (GUIDSTRING)_Speaker6, [out](INTEGER)_Success, [out](INTEGER)_DialogInstance, (INTEGER)_AllowSpellVocal)`

### Example(s)

```
PROC
PROC_GUS303917_TryClearDialogFlagFor((CHARACTER)_Speaker)
AND
StartDialog_Internal(CC_Wyll_Intro_22e1f2cd-17ab-0c1b-e679-015faa6456dd,0,_Speaker,NULL_00000000-0000-0000-0000-000000000000,NULL_00000000-0000-0000-0000-000000000000,NULL_00000000-0000-0000-0000-000000000000,NULL_00000000-0000-0000-0000-000000000000,NULL_00000000-0000-0000-0000-000000000000,_,_Instance,0)
THEN
StopWorldTimeline(_Instance);
DB_BUGFIX_Marker("GUS-303917",_Speaker);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.Gustav.BG3_SavegamePatches)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+StartDialog_Internal)
