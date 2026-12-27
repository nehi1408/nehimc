// Buff co dieu kien khi an thuc an (mo khoa qua chuong 6: Thanh Tuu & Buff Dieu Kien)
// Tag luu vinh vien theo nguoi choi, khong bi mat khi chet hay uong sua

ItemEvents.foodEaten(event => {
    const player = event.player
    if (!player || player.isFake()) return

    const itemId = event.item.id
    const tags = player.tags

    // An Ca rot vang -> 5 giay No ne (Saturation I)
    if (itemId === 'minecraft:golden_carrot' && tags.contains('cbuff_golden_carrot')) {
        player.runCommandSilent('effect give @s minecraft:saturation 5 0 true')
    }

    // An Tao vang -> 10 giay Nhin dem (Night Vision) + Haste I
    if (itemId === 'minecraft:golden_apple' && tags.contains('cbuff_golden_apple')) {
        player.runCommandSilent('effect give @s minecraft:night_vision 10 0 true')
        player.runCommandSilent('effect give @s minecraft:haste 10 0 true')
    }

    // An Thit bo nuong -> 10 giay Strength I
    if (itemId === 'minecraft:cooked_beef' && tags.contains('cbuff_steak')) {
        player.runCommandSilent('effect give @s minecraft:strength 10 0 true')
    }
})
