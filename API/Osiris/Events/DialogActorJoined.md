
### Full Definitions

`event DialogActorJoined((DIALOGRESOURCE)_Dialog, (INTEGER)_InstanceID, (GUIDSTRING)_Actor, (INTEGER)_SpeakerIndex)`

### Example(s)

```
IF
DialogActorJoined((DIALOGRESOURCE)CRE_BloodOfLathander_1d36d5d0-7329-6fd2-2961-ceea3402980e, _ID, _Player, _)
AND
DB_Players((CHARACTER)_Player)
AND
NOT DB_CRE_BloodOfLathanderPickuper((CHARACTER)_Player)
AND
DB_CRE_BloodOfLathander_BarrierTeleportOut_Index(_Index)
AND
IntegerSum(_Index, 1, _NewIndex)
THEN
DB_CRE_BloodOfLathadner_CharactersWatchingThePickup(_Player, _Index);
NOT DB_CRE_BloodOfLathander_BarrierTeleportOut_Index(_Index);
DB_CRE_BloodOfLathander_BarrierTeleportOut_Index(_NewIndex);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act1b_CRE_Lance)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogActorJoined)
