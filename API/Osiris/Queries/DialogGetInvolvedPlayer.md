
### Full Definitions

`query DialogGetInvolvedPlayer((INTEGER)_InstanceID, (INTEGER)_Index, [out](GUIDSTRING)_Player)`

### Example(s)

```
PROC
PROC_GlobalFlagReactionAfterDialog((FLAG)CRE_Hatchery_State_EggKicked_4cd3d2a8-db6e-4f20-b80e-b49ac2066c43, _, _Id)
AND
DialogGetInvolvedPlayer(_Id, 1, _Player)
THEN
Die(S_CRE_GithyankiEgg_999b6dd7-2901-4604-8280-1931a5217a94, DEATHTYPE.Physical, _Player, 0, 0, 1.0);
PROC_SetOnStage(S_CRE_GithyankiEgg_999b6dd7-2901-4604-8280-1931a5217a94, 0);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act1b_CRE_Exterior)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogGetInvolvedPlayer)
