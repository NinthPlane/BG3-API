
### Full Definitions

`query DialogFindReservedSpeakerSlot((INTEGER)_InstanceID, (GUIDSTRING)_Actor, [out](INTEGER)_SpeakerSlot)`

### Example(s)

```
PROC
PROC_StartDialog_AddExtraSpeakers(END_GatherYourAllies_GatheredAllies_52f087e3-36b0-8372-d473-837bb6a78079, (INTEGER)_ID)
AND
DB_END_General_PartyMindFlayer((CHARACTER)_Mindflayer)
AND
NOT DB_Avatars(_Mindflayer)
AND
CharacterGetOwner(_Mindflayer, _MindflayerOwner)
AND
DialogFindReservedSpeakerSlot(_ID, _Mindflayer, _SpeakerSlot)
AND
_SpeakerSlot != -1
AND
IsInTrigger(_MindflayerOwner, S_END_PartyMemberTeleport_b8d5ff34-ccc2-425c-a712-172497273dc0, 1)
AND
QRY_SpeakerIsAvailable(_Mindflayer)
THEN
PROC_DialogAddSpeakingActorAt(_ID, _Mindflayer, _SpeakerSlot);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act3c_END_GatherYourAllies)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogFindReservedSpeakerSlot)
