### Description

This query is part of the Swarm system. Assigns the `_Target` to a swarm group by its `_SwarmGroup` string id.

### Further Information

If you want to clear a swarm group, there’s no separate call for that. Set an empty string as a value for `_SwarmGroup` instead. A swarm group can also be set from an editor in a sidebar for a character.

### Full Definitions

`call RequestSetSwarmGroup((GUIDSTRING)_Target, (STRING)_SwarmGroup)`

### Example(s)

```
PROC
PROC_DruidAttack_Init()
AND
DB_DruidAttack_DruidAnimals(_Animal)
THEN
RequestSetSwarmGroup(_Animal, "DruidAttack_Animals");
```

### See Also

- [SwarmAIGroupLeft](../Events/SwarmAIGroupLeft.md)
- [SwarmAIGroupJoined](../Events/SwarmAIGroupJoined.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RequestSetSwarmGroup)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RequestSetSwarmGroup)
- [Source](https://docs.baldursgate3.game/index.php?title=RequestSetSwarmGroup)
