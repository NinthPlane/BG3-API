### Description

Returns the value `_Value` of an attribute `_Attribute` of character `_Character`.

### Full Definitions

`query GetAbility((CHARACTER)_Character, (STRING)_Attribute, [out](INTEGER)_Value)`

### Example(s)

```
PROC_CrimeSetupWarning((STRING)_CrimeRegion,(INTEGER)_CrimeID,(CHARACTER)_Warner,(CHARACTER)_Criminal1,(CHARACTER)_Criminal2,(CHARACTER)_Criminal3,(CHARACTER)_Criminal4,(DIALOGRESOURCE)_WarningDialog)
AND
DB_Players(_Criminal1)
AND
GetAttitudeTowardsPlayer(_Warner,_Criminal1,_Attitude)
AND
GetAbility(_Criminal1,"Charisma",_CharismaValue)
AND
IntegerSum(_Attitude,_CharismaValue,_Total)
AND
// With Charisma 10 and 0 attitude, allows for 1 assault, 1 item destroy, 2 vandalise, 2 pickpocket,
// 4 trespassing, .. before a non-guard NPC victim will get angry (which in turn results in calling
// guards to arrest)
_Total < -10
THEN
SetFlag((FLAG)_Crime_IsAngry, _Warner, 0);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetAbility)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetAbility)
- [Source](https://docs.baldursgate3.game/index.php?title=GetAbility)
