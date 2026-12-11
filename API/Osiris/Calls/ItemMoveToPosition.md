### Description

Makes `_Item` move with initial speed `_Speed` m/s and with acceleration `_Acceleration` m/s2 to `_Target`. When the item stops moving, the `_Event` should be raised for the item, but see the notes for details about this.

### Further Information

If the item is in a different level than the current one, this call behaves like a teleport inside that other level: the coordinates of the item are adjusted and the event is thrown immediately.

Movements for items cannot be queued. Starting a new movement for an item that was already moving will replace the previous movement (and arrival event) with the new one.

Triggers left/entered during the move will result in [ItemEnteredTrigger](../Events/ItemEnteredTrigger.md) and [ItemLeftTrigger](../Events/ItemLeftTrigger.md) events as appropriate.

### Full Definitions

`call ItemMoveToPosition((ITEM)_Item, (REAL)_X, (REAL)_Y, (REAL)_Z, (REAL)_Speed, (REAL)_Acceleration, (STRING)_Event, (INTEGER)_DoHits)`

`call ItemMoveToPosition((ITEM)_Item, (REAL)_X, (REAL)_Y, (REAL)_Z, (REAL)_Speed, (REAL)_Acceleration, (STRING)_Event)`

`call ItemMoveToPosition((ITEM)_Item, (REAL)_X, (REAL)_Y, (REAL)_Z, (REAL)_Speed, (REAL)_Acceleration)`

### Example(s)

```
IF
UseStarted(_, _MindFlayerColony_Elevator_B__ElevatorSwitch)
AND
DB_SCL_Benchmark_ElevatorMoveTo(_MoveTo)
AND
DB_SCL_Benchmark_ElevatorPoints(_MoveTo, _MoveToPoint, _Sound)
AND
GetPosition(_MoveToPoint, _X, _Y, _Z)
THEN
ItemMoveToPosition(_MindFlayerColony_SoundHelper, _X, _Y, _Z, 3.0, 0.0, "", 0);
```

### See Also

- [ItemMoveTo](ItemMoveTo.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ItemMoveToPosition)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ItemMoveToPosition)
- [Source](https://docs.baldursgate3.game/index.php?title=ItemMoveToPosition)
