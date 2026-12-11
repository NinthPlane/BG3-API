### Description

This system query returns the `_CrimeType` of disturbance with `_CrimeID`.

### Further Information

The `_CrimeType` is essentially the name of the disturbance as found in the **stats editor**. Since the disturbance pipeline does not always explicitly refer to the name of the disturbance by opting to operate using the `_CrimeID` instead, this query is useful to check that we are working with the desired disturbance type.

### Full Definitions

`query CrimeGetType((INTEGER)_CrimeID, [out](STRING)_Type)`

### Example(s)

```
IF
CharacterOnCrimeSensibleActionNotification(_NPC, _Region, _CrimeID,_, _, _, _, _, _, 1)
AND
CrimeGetType(_CrimeID, _MyDisturbance)
AND
DB_OnlyReactOnceDisturbance(_MyDisturbance)
THEN
PROC_CharacterDisableCrime(_NPC, _MyDisturbance);
```

### See Also

- [CrimeGetDetectionRange](CrimeGetDetectionRange.md)
- [CrimeGetTension](CrimeGetTension.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeGetType)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeGetType)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeGetType)
