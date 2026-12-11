### Description

This call is used to make `_Character` ignore the disturbance with `_CrimeID`.

### Further Information

Sometimes, tag reactions and faction relations are not enough to filter who reacts to a disturbance. This call is often used to make a group of NPCs ignore crimes committed towards another group of NPCs regardless of the relation between their factions. While guards typically care if you assault an NPC they are neutral towards, they might not care if you’re both in jail.

### Full Definitions

`call CrimeIgnoreCrime((INTEGER)_CrimeID, (GUIDSTRING)_NPC)`

### Example(s)

```
PROC
PROC_CharacterRegisterCrime_Success(_Char, _CrimeType, _StoryActionID, _Evidence, _Victim, _CrimeID)
AND
DB_PrisonerVictim(_Victim)
AND
DB_UncaringGuards(_Guard)
THEN
CrimeIgnoreCrime(_CrimeID, _Guard);
```

### See Also

- [CrimeStopIgnoringCrime](CrimeStopIgnoringCrime.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeIgnoreCrime)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeIgnoreCrime)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeIgnoreCrime)
