### Description

Returns whether a disturbance/crime is continuous.

Parameters:

- `_CrimeID`: the disturbance/crime’s ID
- `_Bool`: `1` if the disturbance/crime is continue, `0` otherwise.

### Full Definitions

`query CrimeIsContinuous((INTEGER)_CrimeID, [out](INTEGER)_Bool)`

### Example(s)

```
IF
CharacterSelectedAsBestUnavailableFallbackLead(_Char,_Region,_NewCrime,_OldCrime)
AND
CrimeHasProperty(_NewCrime, Stealth_96ae44a0-7bee-4468-b539-19de16b78025, 0)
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

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeIsContinuous)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeIsContinuous)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeIsContinuous)
