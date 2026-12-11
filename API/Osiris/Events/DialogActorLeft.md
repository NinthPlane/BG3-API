
### Full Definitions

`event DialogActorLeft((DIALOGRESOURCE)_Dialog, (INTEGER)_InstanceID, (GUIDSTRING)_Actor, (INTEGER)_InstanceEnded)`

### Example(s)

```
IF
DialogActorLeft(_Dialog, _ID, _Player, _)
AND
DB_MOO_MintharaFate_QueueMintharaFollow(_ID)
AND
DB_Players((CHARACTER)_Player)
AND
DB_GlobalFlag(MOO_MintharaFate_State_Following_f745cd7c-b3e6-cca7-10f3-a68efc02c4d3)
THEN
SetEntityEvent(S_GOB_DrowCommander_25721313-0c15-4935-8176-9f134385451b, "ClearPeaceReturn", 1);
ClearFlag(MOO_MintharaFate_State_Waiting_609996c8-75d1-89f0-9ad3-1b7f73aee11d, NULL_00000000-0000-0000-0000-000000000000, 0);
AddPartyFollower(S_GOB_DrowCommander_25721313-0c15-4935-8176-9f134385451b, _Player);
SetFlag(MOO_MintharaFate_State_FollowedPlayer_9bd30b81-0890-678f-75db-8ec3674a1a0a, _Player, 0);
DB_MOO_MinatharaFate_Owner((CHARACTER)S_GOB_DrowCommander_25721313-0c15-4935-8176-9f134385451b, _Player);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act2_MOO_MintharaFate)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogActorLeft)
