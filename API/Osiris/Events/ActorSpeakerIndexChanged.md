
### Full Definitions

`event ActorSpeakerIndexChanged((INTEGER)_InstanceID, (GUIDSTRING)_Player, (INTEGER)_OldIndex, (INTEGER)_NewIndex)`

### Example(s)

```
IF
ActorSpeakerIndexChanged(_Inst,_Speaker,_OldIndex,_NewIndex)
AND
IntegerSum(_OldIndex, 1, _OldIndexOneBased)
AND
IntegerSum(_NewIndex, 1, _NewIndexOneBased)
THEN
DB_DialogInstance_SpeakersRemapped(_Inst);
DB_DialogInstance_SpeakersToSwap(_Inst,_Speaker,_OldIndexOneBased,_NewIndexOneBased);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.Shared.__AAA_FirstGoal)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ActorSpeakerIndexChanged)
