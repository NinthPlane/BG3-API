
### Full Definitions

`call TrackAnalyticsInfo((STRING)_EventName, (STRING)_EventData, (CHARACTER)_Character)`

### Example(s)

```
IF
CrimeIsRegistered(_NPC, _Crime, _, _, _Player, _, _, _)
AND
DB_PartyMembers(_Player)
AND
DB_GLO_Backgrounds_Tags((TAG)CRIMINAL_74ed9de3-fff5-419a-949b-18bd5e17944e)
AND
QRY_CRIME_IsCrimeFamilyMember(_Crime, "Murder")
AND
QRY_GLO_Backgrounds_IsCivilian(_NPC)
AND
GUIDToString(_NPC, _GuidString)
AND
Concatenate("killedNPC:",_GuidString,_ParamString)
THEN
TrackAnalyticsInfo("bgg_killInnocent", _ParamString, _Player);
PROC_GLO_Backgrounds_CompleteGoal(_Player, "GLO_Criminal_KillInnocent");
```
[Source](https://bg3.norbyte.dev/search?iid=Script.Gustav.GLO_Backgrounds)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TrackAnalyticsInfo)
