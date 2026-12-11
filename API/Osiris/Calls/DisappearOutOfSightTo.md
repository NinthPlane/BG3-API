### Description

The `DisappearOutOfSightTo` call allows a character to disappear from sight, moving toward a specified target object, sending an event upon disappearing.

Parameters:

- `_Character`: The character to disappear
- `_TargetObject`: An object in the level towards which the character should try to disappear towards. This parameter can be `NULL_00000000-0000-0000-0000-000000000000`.
- `_MovementSpeed`: The speed at which characters disappear. Valid values are: `"Stroll"`, `"Walk"`, `"Run"`, `"Sprint"`
- `_IncreaseSpeed`: Used to make a character’s speed increase over time. `0` for no, `1` for yes
- `_Event`: Story event sent on `_Character` upon disappearing
- (optional) `_MovementID`: An integer that tracks a specific instance of using this call. Set to a positive integer number or skip the parameter if not needed. It must be larger than `-1` or it will throw an assert. If not set, it will default to `-1` in code.

It calculates an angle between the selected `_Character` and `_TargetObject` when called, then tries to find a valid position that is out of sight for players in the given angle direction using flood pathfinding methods. If a valid position is found, `_Character` is moved towards and disappears when it reaches it, sending the `_Event`.

- If the specified `_TargetObject` is not valid, it defaults to an angle along the Z axis instead
- The destination position is taken from `_TargetObject`’s position at the time of using the call and as such will not update if `_TargetObject`’s position changes afterwards
- If a valid position is not found by the flood algorithm, the `_Character`’s current position is given as a target position, resulting in the character disappearing instantly
- If an invalid `_MovementSpeed` is entered, it defaults to `"Walk"`
- If `_MovementID` is `-1` and the disappear task gets cancelled, the [DisappearOutOfSightToCancelled](../Events/DisappearOutOfSightToCancelled.md) event will not be thrown

If a Disappear task gets cancelled before throwing a completed event, and `_MovementID` is `>= 0`, it will throw a [DisappearOutOfSightToCancelled](../Events/DisappearOutOfSightToCancelled.md) event.

### Full Definitions

`call DisappearOutOfSightTo((CHARACTER)_Character, (GUIDSTRING)_Target, (STRING)_MovementSpeed, (INTEGER)_IncreaseSpeed, (STRING)_DisappearEvent, (INTEGER)_StoryTransactionID)`

`call DisappearOutOfSightTo((CHARACTER)_Character, (GUIDSTRING)_Target, (STRING)_MovementSpeed, (INTEGER)_IncreaseSpeed, (STRING)_DisappearEvent)`

### See Also

- [DisappearOutOfSightToCancelled](../Events/DisappearOutOfSightToCancelled.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DisappearOutOfSightTo)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DisappearOutOfSightTo)
- [Source](https://docs.baldursgate3.game/index.php?title=DisappearOutOfSightTo)
