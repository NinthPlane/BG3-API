### Description

Undoes any effects from calls to [CrimeAreaSetTensionModifier](CrimeAreaSetTensionModifier.md).

Parameters:

- `_Trigger`: the crime area trigger for which to reset the tension modifier.

### Further Information

See [CrimeAreaSetTensionModifier](CrimeAreaSetTensionModifier.md).

### Full Definitions

`call CrimeAreaResetTensionModifier((TRIGGER)_CrimeArea)`

### Example(s)

```
IF
DB_Dead(_Victim)
AND
DB_VictimsAndCrimeTriggers(_Victim, _Trigger)
THEN
NOT DB_VictimsAndCrimeTriggers(_Victim, _Trigger);
CrimeAreaResetTensionModifier((TRIGGER)_Trigger);
```

### See Also

- [CrimeAreaGetTensionModifier](../Queries/CrimeAreaGetTensionModifier.md)
- [CrimeAreaSetTensionModifier](CrimeAreaSetTensionModifier.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeAreaResetTensionModifier)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeAreaResetTensionModifier)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeAreaResetTensionModifier)
