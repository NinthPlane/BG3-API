### Description

This event fires in the event that an investigator **currently busy with a lower priority disturbance** is the only potential lead that can react to a **higher priority disturbance**.

Parameters:

- `_Character` is the character selected as the **fallback lead**.
- `_CrimeRegion` is the **crime region** in which the reaction takes place.
- `_UnavailableForCrimeID` is the more important disturbance which has no lead.
- `_BusyCrimeID` is the ID of the disturbance our fallback lead was involved in before the switch.

### Further Information

- This event is intended for generic scripting only, to support our disturbance system.
- Usually characters that are selected in such a way end up starting combat with criminals.

### Full Definitions

`event CharacterSelectedAsBestUnavailableFallbackLead((CHARACTER)_Character, (STRING)_CrimeRegion, (INTEGER)_UnavailableForCrimeID, (INTEGER)_BusyCrimeID)`

### Example(s)

```
IF
CharacterSelectedAsBestUnavailableFallbackLead(_Char,_Region,_NewCrime,_OldCrime)
AND
CrimeHasProperty(_NewCrime, BackgroundReaction_db918cfb-a484-437c-93bb-8bc36fe98a9c, 0)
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

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterSelectedAsBestUnavailableFallbackLead)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CharacterSelectedAsBestUnavailableFallbackLead)
- [Source](https://docs.baldursgate3.game/index.php?title=CharacterSelectedAsBestUnavailableFallbackLead)
