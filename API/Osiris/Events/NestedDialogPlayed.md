
### Full Definitions

`event NestedDialogPlayed((DIALOGRESOURCE)_Dialog, (INTEGER)_InstanceID)`

### Example(s)

```
IF
NestedDialogPlayed(CAMP_Mizora_TalkToResurrectRavengard_a3881b60-bec8-0f55-99fe-7b22f6e93592, _Id)
AND
DB_DialogPlayers(_Id, _Player, 1)
THEN
DB_CAMP_Ravengard_MizoraResurrectsRavengardAfterIRNDestruction_LeadingPlayer((CHARACTER)_Player);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act3_OriginMoments_Wyll)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+NestedDialogPlayed)
