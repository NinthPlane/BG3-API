### Description

Response to [RequestCanCombine](../Events/RequestCanCombine.md), [RequestCanDisarmTrap](../Events/RequestCanDisarmTrap.md), [RequestCanLockpick](../Events/RequestCanLockpick.md), [RequestCanMove](../Events/RequestCanMove.md), [RequestCanPickup](../Events/RequestCanPickup.md) or [RequestCanUse](../Events/RequestCanUse.md) events that are sent from code. `_Character` is the character and `_RequestId` is the identifier of the request, supplied by the relevant event. If `_Result` is `0`, the action attempt is blocked. Otherwise, the action passes and continues.

- The above requests time out and continue after 1 second if Osiris does not reply.
- For [RequestCanLoot](../Events/RequestCanLoot.md), use [LootRequestProcessed](LootRequestProcessed.md)

### Full Definitions

`call RequestProcessed((CHARACTER)_Character, (INTEGER)_RequestId, (INTEGER)_RequestAccepted)`

### See Also

- [RequestCanCombine](../Events/RequestCanCombine.md)
- [RequestCanDisarmTrap](../Events/RequestCanDisarmTrap.md)
- [RequestCanLockpick](../Events/RequestCanLockpick.md)
- [RequestCanMove](../Events/RequestCanMove.md)
- [RequestCanPickup](../Events/RequestCanPickup.md)
- [RequestCanLoot](../Events/RequestCanLoot.md)
- [LootRequestProcessed](LootRequestProcessed.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RequestProcessed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RequestProcessed)
- [Source](https://docs.baldursgate3.game/index.php?title=RequestProcessed)
