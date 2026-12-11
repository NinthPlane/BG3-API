### Description

Causes story event `_Event` to be thrown for each character currently inside `_Trigger`. This does not require `_Trigger` to be first registered for these or any other characters.

Once all characters inside the trigger have been iterated through, `_CompletionEvent` story event is sent for `NULL_00000000-0000-0000-0000-000000000000`

### Further Information

It is not possible to iterate all items in a trigger in the same way. You have to use call [TriggerRegisterForItems](TriggerRegisterForItems.md) and keep track of the items entering/exiting the trigger in that case.

### Full Definitions

`call TriggerLaunchIterator((TRIGGER)_Trigger, (STRING)_Event, (STRING)_CompletionEvent)`

### Example(s)

```
PROC
PROC_StartDragonScene((CHARACTER)_)
THEN
TriggerLaunchIterator(_GithBridgeOnBox, "OnBridge", "");

IF
EntityEvent((CHARACTER)_NPC, "OnBridge")
AND
NOT DB_Fodder(_NPC, _, _)
AND
NOT DB_Gith(_NPC,_)
THEN
TeleportTo(_NPC, _GithBridgeOutPoint, "");
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TriggerLaunchIterator)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TriggerLaunchIterator)
- [Source](https://docs.baldursgate3.game/index.php?title=TriggerLaunchIterator)
