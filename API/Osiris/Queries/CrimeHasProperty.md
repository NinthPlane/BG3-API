### Description

Returns whether the disturbance/crime definition of a particular disturbance has a certain property.

Parameters:

- `_CrimeID`: the disturbance/crime ID to check
- `_DisturbanceProperty`: the property to check
- `_HasProperty`: `1` if the disturbance’s definition has the property, `0` if not

### Full Definitions

`query CrimeHasProperty((INTEGER)_CrimeID, (DISTURBANCEPROPERTY)_DisturbanceProperty, [out](INTEGER)_HasProperty)`

### Example(s)

```
IF
CharacterSelectedAsBestUnavailableFallbackLead(_Char,_Region,_NewCrime,_OldCrime)
AND
CrimeHasProperty(_NewCrime, _BackgroundReaction, 0)
AND
IsSpeakerReserved(_Char,1)
AND
CrimeIsContinuous(_OldCrime,0)
THEN
PROC_ForceStopDialog(_Char);
PROC_CRIME_MakeTemporaryHostileToCriminalsOf(_Char, _OldCrime);
PROC_CRIME_MakeTemporaryHostileToCriminalsOf(_Char, _NewCrime);
```

### See Also

- [CrimeTypeHasProperty](CrimeTypeHasProperty.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeHasProperty)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeHasProperty)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeHasProperty)
