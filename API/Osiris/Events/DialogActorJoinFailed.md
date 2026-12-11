
### Full Definitions

`event DialogActorJoinFailed((DIALOGRESOURCE)_Dialog, (INTEGER)_InstanceID, (GUIDSTRING)_Actor)`

### Example(s)

```
IF
DialogActorJoinFailed((DIALOGRESOURCE)COL_KethericShowdown_ChosenThree_94ef9fa6-729b-d34a-623a-74a8c3ba187f,_,_Char)
AND
DB_COL_KethericShowdown_ChosenThree_PartyMemberSpeakers((GUIDSTRING)_Char)
THEN
NOT DB_COL_KethericShowdown_ChosenThree_PartyMemberSpeakers((GUIDSTRING)_Char);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act2_COL_KethericShowdown)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogActorJoinFailed)
