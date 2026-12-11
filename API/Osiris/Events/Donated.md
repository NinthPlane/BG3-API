### Description

The event is triggered when the `_FromObject` donates something to `_ToObject`.

### Further Information

Requires using a **Trade dialog** node with type “**Donate**”.

### Full Definitions

`event Donated((ITEM)_DonatedObject, (GUIDSTRING)_FromObject, (GUIDSTRING)_ToObject, (INTEGER)_DonatedObjectValue)`

### Example(s)

```
IF
Donated(_MovedItem, _Player, _Helper, _ItemValue)
AND
DB_Players((CHARACTER)_Player)
AND
DB_Offerings((CHARACTER)_Helper, _, _)
THEN
PROC_EvaluateTradeDeal(_Player, _Helper, _ItemValue, 0);
SetFlag(_Event_GiveSomething, _Player);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Donated)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Donated)
- [Source](https://docs.baldursgate3.game/index.php?title=Donated)
