### Description

Opens an inventory view of the `_Target` character for the `_Looter` character (a player).

Parameters:

- `_Looter` - Character doing the looting.
- `_Target` - Character being looted.
- `_Bool` - “0” if `_Target` is not lootable at all, “1” if it is.

### Further Information

- This is the same inventory view you get when looting dead bodies.
- `_Target` does not need to be dead.
- Being lootable depends on two things:
  - The lootable flag needs to be set on the character, either via the side bar in the editor or via `SetCharacterLootable` call. Note that the query will only check this condition and fail if it's not met, and not the next one.
  - The character needs to be in a lootable state. All dead characters are by default in a lootable state, but others can also be made lootable by applying the Lootable boost, normally through a status, KnockOut or Surrendered characters.
  - Note that there are always some frame delays before a status takes effect in the game (wait for the [CanBeLootedCapabilityChanged](../Events/CanBeLootedCapabilityChanged.md) event to arrive).
- When this query returns 1, it results in a `RequestCanLoot` event. If the character was not in a lootable state, then regardless of what Osiris replies, the looting will fail.

### Full Definitions

`query OpenCharacterLootUI((CHARACTER)_Looter, (CHARACTER)_Target, [out](INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_FlagReactionAfterDialog(_NPC, (FLAG)_NonLethal_Loot, _, _DialogID)
AND
DB_DialogPlayers(_DialogID, _Player, _)
AND
OpenCharacterLootUI((CHARACTER)_Player, (CHARACTER)_NPC, 1)
THEN
ClearFlag((FLAG)_NonLethal_Loot, _NPC);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+OpenCharacterLootUI)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=OpenCharacterLootUI)
- [Source](https://docs.baldursgate3.game/index.php?title=OpenCharacterLootUI)
