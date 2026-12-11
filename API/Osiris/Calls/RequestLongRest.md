### Description

Makes a request to code for initiating a **long rest** to end a camp night on `_Initiator`, can be forced by `_IsForced` if the bool is set as 1 or remain unforced if bool is set as 0.

### Further Information

Can react to the `LongRestStarted()`, `LongRestFailed()`or `LongRestCancelled()` events.

- `LongRestStarted()`- Successfully started the **long rest.**
- `LongRestFailed()` - Failed to start the **long rest**.
- `LongRestCancelled()` - **Long rest** was cancelled.

### Full Definitions

`call RequestLongRest((CHARACTER)_Initiator, (INTEGER)_IsForced)`

### Example(s)

```
PROC
PROC_RequestLongRest((CHARACTER)_Player)
AND
DB_Camp_ForceNextLongRest(1)
THEN
RequestLongRest(_Player, 1);
```

### See Also

- [LongRestCancelled](../Events/LongRestCancelled.md)
- [LongRestFinished](../Events/LongRestFinished.md)
- [LongRestStarted](../Events/LongRestStarted.md)
- [LongRestStartFailed](../Events/LongRestStartFailed.md)
- [UserCharacterLongRested](../Events/UserCharacterLongRested.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RequestLongRest)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RequestLongRest)
- [Source](https://docs.baldursgate3.game/index.php?title=RequestLongRest)
