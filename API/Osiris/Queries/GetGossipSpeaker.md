
### Full Definitions

`query GetGossipSpeaker((DIALOGRESOURCE)_Dialog, (INTEGER)_Index, [out](CHARACTER)_Speaker)`

### Example(s)

```
PROC
PROC_WorldGossip_FetchSpeaker((DIALOGRESOURCE)_AutomatedDialog,(INTEGER)_Index)
AND
GetGossipSpeaker(_AutomatedDialog,_Index,_Speaker)
AND
IntegerSum(_Index,1,_NextIndex)
THEN
DB_GossipSpeaker(_AutomatedDialog,_Index,_Speaker);
PROC_WorldGossip_FetchSpeaker(_AutomatedDialog,_NextIndex);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.Shared.GLO_WorldGossip)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetGossipSpeaker)
