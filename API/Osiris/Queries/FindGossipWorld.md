
### Full Definitions

`query FindGossipWorld((CHARACTER)_Character, [out](DIALOGRESOURCE)_Dialog, [out](STRING)_Type)`

### Example(s)

```
PROC
PROC_StartWorldGossip((CHARACTER)_Player)
AND
FindGossipWorld(_Player,_AutomatedDialog,_Type)
THEN
PROC_WorldGossip_FetchSpeaker(_AutomatedDialog,1);
PROC_WorldGossip_StartGossip(_AutomatedDialog);
PROC_WorldGossip_Cleanup(_AutomatedDialog);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.Shared.GLO_WorldGossip)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+FindGossipWorld)
