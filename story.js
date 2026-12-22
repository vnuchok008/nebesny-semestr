window.STORY_TEXT = `
[meta]
title="Небесный семестр"
projectId=sky-semester-kgu-26
startScene=title
lang=ru
mode=debug
autosave=true
engine.optimized=false
transition=fade
transitionMs=150
aboutEnabled=true
aboutTitle="О новелле"
aboutText="Небесный семестр · 12+[br]Учебная визуальная новелла · 2026[br]Движок VN Vertical Engine — Илья Барило.[br][br]Для победы нужна скорость 90. Если скорости не хватит, доверие 35 спасёт факультет. Репутация открывает помощь соперника. Нажмите на текст для продолжения, на диаграмму для просмотра графа."

[bg]
deck file=assets/backgrounds/bg-uni-yard-night-wide.webp
hangar file=assets/backgrounds/bg-it-lab.webp
race file=assets/backgrounds/bg-campus-hall.webp
raceFog file=assets/backgrounds/bg-race-fog.webp
archive file=assets/backgrounds/bg-library-evening-wide.webp
cover file=assets/backgrounds/cover.webp

[char]
ethan file=assets/characters/p2.webp name="Итан Росс" color=#FFCF86
ethan emotion=neutral file=assets/characters/p2.webp
ethan emotion=work file=assets/characters/p3.webp
ethan emotion=joy file=assets/characters/p4.webp
anna file=assets/characters/p5.webp name="Анна Линд" color=#FFE0AE
anna emotion=serious file=assets/characters/anna_serious.webp
anna emotion=joy file=assets/characters/anna_joy.webp
igor file=assets/characters/p6.webp name="Игорь Вайс" color=#83F5E7
igor emotion=relieved file=assets/characters/igor_relieved.webp
igor emotion=anxious file=assets/characters/igor_anxious.webp
val file=assets/characters/p7.webp name="Валдис Крофт" color=#CAD9FF
val emotion=concerned file=assets/characters/val_concerned.webp
val emotion=grateful file=assets/characters/val_grateful.webp

[audio]
wind file=assets/audio/harbor.mp3 volume=0.75
chase file=assets/audio/flight.mp3 volume=0.8

[game]
coil file=assets/games/coil.html title="Магнитные рули" description="Совместите фазы трёх катушек." cover=assets/backgrounds/bg-it-lab.webp
rift file=assets/games/rift.html title="Туманный Разлом" description="Проведите челнок через пять ворот." cover=assets/backgrounds/bg-campus-hall.webp

[var]
gliderSpeed = 50
teamTrust = 10
reputation = 10
doneEngine = 0
doneSteering = 0
doneAero = 0
mask = 0
chart = 0
radio = 0
rescue = 0
boost = 0
roll = 0
chance = 0
marks = 0
evidence = 0
practice = 0
heatCheck = 0
fogCheck = 0
beaconCheck = 0

[scene]

# Небесный семестр
scene title
hide all
bg cover
menu numbered=false title="Небесный семестр"
choice "Начать полёт   →"
 goto sc01_Prologue
choice "Как играть"
 goto guide
end

# Памятка капитана
scene guide
hide all
bg archive scale=1.2 focusx=0.27 focusy=0.68
"Нажимай на текст для продолжения. Перед вылетом можно посетить три стенда в любом порядке. С каждого забираешь одну модификацию."
"Тяга — твоя скорость. Для победы нужно 90. Даже если отстанешь, 35 доверия хватит для командного гранта."
"При репутации от 20 соперник поделится частотой. В мини-играх можно передать управление автоматике. Звук и граф доступны сверху."
menu numbered=false title="Бортовая памятка"
choice "К первой главе"
 goto sc01_Prologue
choice "К обложке"
 goto title
end

# I   Последний звонок
scene sc01_Prologue
hide all
bg deck
music wind loop
"Колокол на верхней палубе пробил дважды. На третий удар ему уже наклеили бирку «Лот 047»."
show ethan neutral scale=1.1 focusx=0.54 focusy=0.452
ethan: "Простите, а чем нам завтра на пары звонить?"
"Кладовщик молча указал на бирку у меня за спиной. «Лот 048. Дирижабль учебный. На разборку»."
hide all
"До торгов оставались сутки. До старта Небесных Игр — сорок минут. Победитель получал грант, которого хватило бы выкупить весь «Цеппелин-Прайм»."
"В кармане звякнул ключ от «Буревестника». Второй год на эфиромеханике, три долга и целых девять минут в должности капитана."
menu numbered=false title="Где собираем экипаж?"
choice "В рубке у Анны"
 goto sc02_BridgeMeeting
choice "У стапелей с Игорем"
 goto sc03_SoloInspection
end

# Одна лишняя линия
scene sc02_BridgeMeeting
hide all
bg archive scale=1.32 focusx=0.4 focusy=0.32
show anna serious scale=1 focusx=0.44 focusy=0.5
anna: "Смотри на эту карту. Вчера у Крофта под килем было две магнитных рельсы. Сегодня в отчёте одна."
show ethan neutral scale=1.18 focusx=0.54 focusy=0.414
ethan: "Знаменитая столичная экономия чернил?"
show anna serious scale=1.38 focusx=0.44 focusy=0.318
anna: "Они просили стереть вторую. Я отказалась. Так у тебя появился штурман без команды."
menu numbered=false title="Что делать с картой?"
choice "Отнести оригинал судьям"
 set teamTrust = teamTrust + 2
 set reputation = reputation + 10
 goto sc05_PragmaticApproach
choice "Попросить Анну вести нас"
 set teamTrust = teamTrust + 6
 set reputation = reputation + 2
 goto sc04_RallyTeam
choice "Сверить оригинал с книгой регистрации"
 goto auditDesk
end

# Под килем
scene sc03_SoloInspection
hide all
bg hangar scale=1.1 focusx=0.55 focusy=0.55
"Из-под крыла торчали два ботинка. На левом мелом было написано «лево»."
show igor anxious scale=1.18 focusx=0.5 focusy=0.414
igor: "Это на случай, если я выгляну за борт и забуду. Итан, я серьёзно. Когда вижу внизу облака, пальцы немеют."
show ethan work scale=1.38 focusx=0.54 focusy=0.318
ethan: "А если сделать так, чтобы ты видел только приборы?"
menu numbered=false title="До вылета 36 минут"
choice "Перенести щиток внутрь"
 set teamTrust = teamTrust + 8
 goto sc04_RallyTeam
choice "Обсудить места за завтраком"
 set gliderSpeed = gliderSpeed + 3
 set teamTrust = teamTrust + 2
 goto sc05_PragmaticApproach
choice "Провести пробу в кабине до вылета"
 goto cabinTrial
end

# Номер на полях
scene auditDesk
hide all
bg archive scale=1.2 focusx=0.36 focusy=0.55
"На столе регистратуры лежит журнал с номерами приложений. Анна листает обратно до вчерашнего вечера."
show anna serious scale=1.12 focusx=0.44 focusy=0.45
anna: "Смотри. Номер листа тот же, что на моей карте. А вот подпись о получении другая."
show ethan neutral scale=1.14 focusx=0.54 focusy=0.43
ethan: "Значит, спорить надо не с Крофтом, а с тем, кто заменил приложение."
menu numbered=false title="Как подтвердить расхождение?"
choice "Сверить печать на старом экземпляре"
 goto auditSeal
choice "Попросить журнал выдачи карт"
 goto auditRegister
end

# Две печати
scene auditSeal
hide all
bg archive scale=1.38 focusx=0.63 focusy=0.48
"На старом экземпляре сохранилась выпуклая печать. На новом — только тёмный отпечаток, без рельефа."
show anna serious scale=1.18 focusx=0.44 focusy=0.414
anna: "Собственно, этого достаточно, чтобы судьи запросили оба листа. Но я не хочу, чтобы моё имя объявили в микрофон до проверки."
menu numbered=false title="Как поступить с доказательством?"
choice "Зарегистрировать расхождение от имени экипажа"
 goto auditFiled
choice "Сделать копию, не называя Анну"
 goto auditDuplicate
end

# Подпись получателя
scene auditRegister
hide all
bg archive scale=1.23 focusx=0.28 focusy=0.65
"В журнале напротив даты стоит номер судейского катера. Кто именно забрал папку, не указано."
show ethan work scale=1.1 focusx=0.54 focusy=0.45
ethan: "Мы можем доказать, что лист заменили. А вот кто — пока нет."
show anna serious scale=1 focusx=0.44 focusy=0.5
anna: "И этого хватит. Не хочу делать из карты обвинительный приговор."
menu numbered=false title="Что передать на старт?"
choice "Передать судьям только проверенные данные"
 goto auditFiled
choice "Оставить копию для сравнения после гонки"
 goto auditDuplicate
end

# Номер обращения
scene auditFiled
hide all
bg archive scale=1.1 focusx=0.45 focusy=0.5
set evidence = 1
set reputation = reputation + 8
set teamTrust = teamTrust + 2
"Дежурный записывает наш номер борта и возвращает оригинал. На клочке бумаги появляется номер обращения."
show anna joy scale=1.12 focusx=0.44 focusy=0.45
anna: "Теперь они обязаны хотя бы открыть папку. Поехали, капитан."
menu numbered=false title="Осталось мало времени"
choice "Собрать экипаж и распределить ответственность"
 goto sc04_RallyTeam
choice "Сразу уточнить маршрут по второй линии"
 goto sc05_PragmaticApproach
end

# Запасной лист
scene auditDuplicate
hide all
bg archive scale=1.32 focusx=0.55 focusy=0.55
set evidence = 2
set teamTrust = teamTrust + 5
"Анна вкладывает копию в задний карман планшета, а оригинал убирает под обложку."
show anna scale=1.1 focusx=0.44 focusy=0.452
anna: "Не для шантажа. Если по дороге увидим старую ветку, будет с чем сравнить."
menu numbered=false title="Куда дальше?"
choice "Пойти к Игорю и закрепить обязанности"
 goto sc04_RallyTeam
choice "Разобраться с почтовой веткой"
 goto sc05_PragmaticApproach
end

# Проба без ветра
scene cabinTrial
hide all
bg hangar scale=1.14 focusx=0.44 focusy=0.52
"Поднимаю створку кабины, но отцеплять борт от стапелей не собираюсь. Игорь садится на место механика."
show igor anxious scale=1.1 focusx=0.5 focusy=0.452
igor: "Даже здесь, пока никуда не летим, от одного вида вниз ноги ватные."
show ethan neutral scale=1.15 focusx=0.54 focusy=0.43
ethan: "Значит, выбираешь, куда смотреть. Я сыграю диспетчера."
menu numbered=false title="Как провести пробу?"
choice "Закрыть обзор и отработать сигналы"
 goto cabinSignals
choice "Оставить узкую щель и спокойно подышать"
 goto cabinWindow
end

# Один, два, три
scene cabinSignals
hide all
bg hangar scale=1.36 focusx=0.6 focusy=0.43
set practice = 1
set teamTrust = teamTrust + 6
"Игорь сдвигает матовую шторку и кладёт руки на пульт. Я стучу по стойке один, два, три раза."
show igor relieved scale=1.06 focusx=0.5 focusy=0.47
igor: "Держим, вверх, домой. Это я могу даже с закрытыми глазами."
show ethan work scale=1.14 focusx=0.54 focusy=0.433
ethan: "Только глаза всё-таки открой. А то я один тут капитан на ощупь."
menu numbered=false title="Закончить репетицию"
choice "Записать правило в общий протокол"
 goto sc04_RallyTeam
choice "Уточнить маршрут с Анной"
 goto sc05_PragmaticApproach
end

# Полоска неба
scene cabinWindow
hide all
bg hangar scale=1.2 focusx=0.34 focusy=0.6
set practice = 2
set teamTrust = teamTrust + 4
set gliderSpeed = gliderSpeed + 2
"Игорь сам оставляет шторку приоткрытой. Сквозь щель виден только край окна и кусок неподвижной стены."
show igor relieved scale=1 focusx=0.5 focusy=0.5
igor: "Так я хотя бы понимаю, где горизонт. Дай сюда отвёртку, закреплю шторку."
menu numbered=false title="Следующий шаг"
choice "Утвердить правила экипажа"
 goto sc04_RallyTeam
choice "Проверить карту и не терять время"
 goto sc05_PragmaticApproach
end

# Три подписи
scene sc04_RallyTeam
hide all
bg hangar
"На заявке одно поле для подписи. Я делю его карандашом на три."
show igor anxious scale=1.38 focusx=0.5 focusy=0.318
igor: "Погоди. То есть если скажу «сброс», ты сбросишь тягу? Даже у самой ленты?"
show ethan neutral scale=1.1 focusx=0.54 focusy=0.452
ethan: "Даже если ректор будет держать её зубами."
menu numbered=false title="Последнее слово при перегреве"
choice "У Игоря. Вписать в протокол"
 set teamTrust = teamTrust + 6
 set reputation = reputation + 3
 goto sc06_WorkshopHub
choice "У меня. Беру риск на себя"
 set gliderSpeed = gliderSpeed + 4
 set reputation = reputation + 2
 goto sc06_WorkshopHub
choice "Доверить сброс Игорю и уточнить маршрут с Анной"
 set teamTrust = teamTrust + 4
 goto sc05_PragmaticApproach
end

# Салфетка из буфета
scene sc05_PragmaticApproach
hide all
bg archive scale=1.2 focusx=0.27 focusy=0.68
"Буфет уже разобрали. Сидим в читальном зале, делим последнюю булку. На салфетке Анна рисует поперечный срез каньона."
show anna serious scale=1.1 focusx=0.44 focusy=0.452
anna: "Вторая линия — старая почтовая ветка. На ней можно обойти затор. Нужен позывной."
show igor relieved scale=1 focusx=0.5 focusy=0.5
igor: "Могу поискать в каталоге. Или прогреть кристалл. Рук у меня пока две."
menu numbered=false title="Поручение Искре"
choice "Найти позывной почтовой ветки"
 set teamTrust = teamTrust + 3
 goto scMap
choice "Прогреть кристалл"
 set gliderSpeed = gliderSpeed + 6
 set reputation = reputation + 2
 goto sc06_WorkshopHub
end

# Почта над бездной
scene scMap
hide all
bg archive scale=1.48 focusx=0.65 focusy=0.41
set chart = 1
"В корешке книги рейсов застрял билет. Пробитый компостером узор похож на созвездие."
show anna scale=1 focusx=0.44 focusy=0.5
anna: "Точка, точка, тире. Станция «Маяк». Отметила на карте."
show ethan neutral scale=1.18 focusx=0.54 focusy=0.414
ethan: "Кто-то ведь каждое утро носил через эту пропасть газеты."
menu numbered=false title="Кому передать код?"
choice "Всем участникам"
 set teamTrust = teamTrust + 1
 set reputation = reputation + 8
 goto sc06_WorkshopHub
choice "Оставить в кабине"
 set gliderSpeed = gliderSpeed + 3
 goto sc06_WorkshopHub
choice "Передать код Анне и сразу идти к катапульте"
 set teamTrust = teamTrust + 2
 goto sc16_CheckPreparedness
end

# II   Мастерская
scene sc06_WorkshopHub
hide all
bg hangar
if mask == 0
show ethan work scale=1.18 focusx=0.54 focusy=0.414
ethan: "Над верстаком три лампы. Когда закончим со стендом, его цепь уйдёт на борт. Второй попытки не будет."
else
hide all
"На табло уже мигает номер нашего борта. Менять узлы ещё можно, пока не отдали швартовы."
end
if mask == 0
menu numbered=false title="Тяга {gliderSpeed} · Доверие {teamTrust} · Репутация {reputation}"
choice "Турбины"
 goto sc07_EngineBranch
choice "Магнитные рули"
 goto sc10_SteeringBranch
choice "Крылья"
 goto sc13_AeroBranch
choice "На стартовую палубу"
 goto sc16_CheckPreparedness
end
elif mask == 1
menu numbered=false title="Тяга {gliderSpeed} · Доверие {teamTrust} · Репутация {reputation}"
choice "Магнитные рули"
 goto sc10_SteeringBranch
choice "Крылья"
 goto sc13_AeroBranch
choice "На стартовую палубу"
 goto sc16_CheckPreparedness
end
elif mask == 2
menu numbered=false title="Тяга {gliderSpeed} · Доверие {teamTrust} · Репутация {reputation}"
choice "Турбины"
 goto sc07_EngineBranch
choice "Крылья"
 goto sc13_AeroBranch
choice "На стартовую палубу"
 goto sc16_CheckPreparedness
end
elif mask == 3
menu numbered=false title="Тяга {gliderSpeed} · Доверие {teamTrust} · Репутация {reputation}"
choice "Крылья"
 goto sc13_AeroBranch
choice "На стартовую палубу"
 goto sc16_CheckPreparedness
end
elif mask == 4
menu numbered=false title="Тяга {gliderSpeed} · Доверие {teamTrust} · Репутация {reputation}"
choice "Турбины"
 goto sc07_EngineBranch
choice "Магнитные рули"
 goto sc10_SteeringBranch
choice "На стартовую палубу"
 goto sc16_CheckPreparedness
end
elif mask == 5
menu numbered=false title="Тяга {gliderSpeed} · Доверие {teamTrust} · Репутация {reputation}"
choice "Магнитные рули"
 goto sc10_SteeringBranch
choice "На стартовую палубу"
 goto sc16_CheckPreparedness
end
elif mask == 6
menu numbered=false title="Тяга {gliderSpeed} · Доверие {teamTrust} · Репутация {reputation}"
choice "Турбины"
 goto sc07_EngineBranch
choice "На стартовую палубу"
 goto sc16_CheckPreparedness
end
else
menu numbered=false title="Все узлы на борту"
choice "Выйти на старт"
 goto sc16_CheckPreparedness
choice "Сверить карту в архиве"
 goto lastMap
end
end

# Оборотная сторона
scene lastMap
hide all
bg archive scale=1.1 focusx=0.55 focusy=0.55
if chart == 1
show anna joy scale=1.38 focusx=0.44 focusy=0.318
anna: "Билет реагирует на тепло! На обороте проступило расписание. Почтовый поезд проходит ровно за минуту до нас."
else
show igor relieved scale=1.1 focusx=0.5 focusy=0.452
igor: "Из старого атласа выпал билет до станции «Маяк». Точка, точка, тире. По этому коду можно открыть почтовую ветку!"
set chart = 1
end
menu numbered=false title="Перед стартом"
choice "Записать частоту для всех"
 set teamTrust = teamTrust + 2
 set reputation = reputation + 6
 goto sc16_CheckPreparedness
choice "Рассчитать попутный поток"
 set gliderSpeed = gliderSpeed + 3
 goto sc16_CheckPreparedness
end

# Сердце машины
scene sc07_EngineBranch
hide all
bg hangar
show ethan work scale=1.1 focusx=0.54 focusy=0.452
ethan: "Под пальцами кристалл стучит вдвое чаще обычного. В пазах медная пыль."
show igor scale=1 focusx=0.5 focusy=0.5
igor: "Можно снять ограничитель. Получим отличный разгон, но на втором витке придётся охлаждать вручную."
menu numbered=false title="Турбина"
choice "Готовить форсаж"
 goto sc08_EngineBoost
choice "Вычищать пазы"
 goto sc09_EngineCrystal
end

# Красная черта
scene sc08_EngineBoost
hide all
bg hangar scale=1.2 focusx=0.27 focusy=0.68
set boost = 1
show igor scale=1 focusx=0.5 focusy=0.5
igor: "На девяти тысячах оборотов открою клапан. Дай знак, когда стрелка войдёт в красную зону."
show ethan work scale=1.18 focusx=0.54 focusy=0.414
ethan: "Договорились. И давай без твоего любимого «примерно»."
set doneEngine = 1
set mask = doneEngine + doneSteering * 2 + doneAero * 4
menu numbered=false title="Ограничитель снят"
choice "Вести разгон вдвоём; в мастерскую"
 set gliderSpeed = gliderSpeed + 13
 set teamTrust = teamTrust + 4
 goto sc06_WorkshopHub
choice "Взять на себя весь газ; в мастерскую"
 set gliderSpeed = gliderSpeed + 17
 set teamTrust = teamTrust - 2
 goto sc06_WorkshopHub
choice "Согласовать спокойный разгон и идти на старт"
 set gliderSpeed = gliderSpeed + 11
 set teamTrust = teamTrust + 2
 goto sc16_CheckPreparedness
end

# Звон стекла
scene sc09_EngineCrystal
hide all
bg hangar scale=1.48 focusx=0.65 focusy=0.41
"Игорь подставляет под кристалл блюдце. На дне среди пыли блестит крохотная стальная пломба с номером 047."
show igor relieved scale=1.18 focusx=0.5 focusy=0.414
igor: "Из нашего колокола! Так вот куда он дел свой третий удар."
set doneEngine = 1
set mask = doneEngine + doneSteering * 2 + doneAero * 4
menu numbered=false title="Кристалл снова поёт"
choice "Отдать пломбу кладовщику; в мастерскую"
 set gliderSpeed = gliderSpeed + 10
 set teamTrust = teamTrust + 2
 set reputation = reputation + 5
 goto sc06_WorkshopHub
choice "Настроить резонанс по звуку; в мастерскую"
 set gliderSpeed = gliderSpeed + 12
 set teamTrust = teamTrust + 3
 goto sc06_WorkshopHub
choice "Опломбировать кристалл и идти на старт"
 set gliderSpeed = gliderSpeed + 9
 set reputation = reputation + 3
 goto sc16_CheckPreparedness
end

# Магнитные рули
scene sc10_SteeringBranch
hide all
bg hangar scale=1.32 focusx=0.4 focusy=0.32
show anna scale=1.38 focusx=0.44 focusy=0.318
anna: "Нос гуляет на три градуса. Совмести светлые метки на катушках. Если времени жалко, доверь это автомату."
set chance = gliderSpeed + teamTrust - 15
if chance > 95
set chance = 95
end
"У автомата {chance}% шанса попасть в допуск. Ручная настройка зависит только от тебя."
game coil difficulty=2 result=roll
if roll == 101
goto sc11_SteeringSuccess
elif roll <= 0
goto sc12_SteeringFail
elif roll <= chance
goto sc11_SteeringSuccess
else
goto sc12_SteeringFail
end

# Точное совпадение
scene sc11_SteeringSuccess
hide all
bg hangar scale=1.1 focusx=0.55 focusy=0.55
show ethan joy scale=1.14 focusx=0.54 focusy=0.433
ethan: "На стенде три огня слились в один. Смотри, Анна, рули стоят даже без рук!"
show anna scale=1 focusx=0.44 focusy=0.5
anna: "Руки всё-таки верни. Особенно в поворотах."
set doneSteering = 1
set mask = doneEngine + doneSteering * 2 + doneAero * 4
menu numbered=false title="Синхронизация"
choice "Настроить резкий отклик; в мастерскую"
 set gliderSpeed = gliderSpeed + 12
 goto sc06_WorkshopHub
choice "Сохранить плавный ход; в мастерскую"
 set gliderSpeed = gliderSpeed + 8
 set teamTrust = teamTrust + 5
 goto sc06_WorkshopHub
choice "Зафиксировать средний отклик и выйти на старт"
 set gliderSpeed = gliderSpeed + 9
 set teamTrust = teamTrust + 2
 goto sc16_CheckPreparedness
end

# Ручная передача
scene sc12_SteeringFail
hide all
bg hangar
"Стрелка ткнулась в край шкалы. Анна вытащила из-под стола велосипедную цепь."
show anna scale=1 focusx=0.44 focusy=0.5
anna: "Дед на такой летал. Когда я говорила, что мне нужен второй пилот, я имела в виду правую педаль."
set doneSteering = 1
set mask = doneEngine + doneSteering * 2 + doneAero * 4
menu numbered=false title="Запасной привод"
choice "Крутить педали по очереди; в мастерскую"
 set gliderSpeed = gliderSpeed + 2
 set teamTrust = teamTrust + 6
 goto sc06_WorkshopHub
choice "Повысить передаточное число; в мастерскую"
 set gliderSpeed = gliderSpeed + 5
 goto sc06_WorkshopHub
choice "Закрепить ручной привод и выйти на старт"
 set gliderSpeed = gliderSpeed + 3
 set teamTrust = teamTrust + 3
 goto sc16_CheckPreparedness
end

# Бумажное крыло
scene sc13_AeroBranch
hide all
bg hangar scale=1.2 focusx=0.27 focusy=0.68
"У форточки Анна пускает бумажный самолётик. Он делает мёртвую петлю и падает мне в нагрудный карман."
show anna scale=1.18 focusx=0.44 focusy=0.414
anna: "Тяжёлый нос. Наш ведёт себя точно так же."
menu numbered=false title="Как перенести центр тяжести?"
choice "Снять обтекатели"
 goto sc14_AeroLight
choice "Поставить элероны"
 goto sc15_AeroAilerons
end

# Под краской
scene sc14_AeroLight
hide all
bg hangar scale=1.48 focusx=0.65 focusy=0.41
"Под листом обшивки обнаружились десятки имён. Выпускники ставили здесь подписи перед каждым стартом."
show ethan neutral scale=1.38 focusx=0.54 focusy=0.318
ethan: "Вот это да. Даже наш ректор. Причём с сердечком."
set doneAero = 1
set mask = doneEngine + doneSteering * 2 + doneAero * 4
menu numbered=false title="Памятная панель"
choice "Отнести на трибуну; в мастерскую"
 set gliderSpeed = gliderSpeed + 11
 set reputation = reputation + 7
 goto sc06_WorkshopHub
choice "Оставить в кабине; в мастерскую"
 set gliderSpeed = gliderSpeed + 8
 set teamTrust = teamTrust + 5
 goto sc06_WorkshopHub
choice "Сохранить панель и выйти на старт"
 set gliderSpeed = gliderSpeed + 8
 set reputation = reputation + 2
 goto sc16_CheckPreparedness
end

# На два голоса
scene sc15_AeroAilerons
hide all
bg hangar scale=1.32 focusx=0.4 focusy=0.32
show igor scale=1.1 focusx=0.5 focusy=0.452
igor: "Чтобы элероны встали ровно, надо тянуть с двух концов. На счёт три. Раз, два…"
"Вместо «три» Игорь чихает. Ключи щёлкают разом."
set doneAero = 1
set mask = doneEngine + doneSteering * 2 + doneAero * 4
menu numbered=false title="Крыло готово"
choice "Повторить на максимальном угле; в мастерскую"
 set gliderSpeed = gliderSpeed + 10
 set teamTrust = teamTrust + 2
 goto sc06_WorkshopHub
choice "Оставить запас для виража; в мастерскую"
 set gliderSpeed = gliderSpeed + 7
 set teamTrust = teamTrust + 6
 goto sc06_WorkshopHub
choice "Выставить нейтральный угол и идти на старт"
 set gliderSpeed = gliderSpeed + 8
 set teamTrust = teamTrust + 3
 goto sc16_CheckPreparedness
end

# III   Стартовая палуба
scene sc16_CheckPreparedness
hide all
bg deck scale=1.1 focusx=0.55 focusy=0.55
if mask == 0
show igor anxious scale=1 focusx=0.5 focusy=0.5
igor: "Мы даже кожух не открывали. Надеюсь, прошлогодние настройки ещё годятся."
elif mask == 7
show ethan joy scale=1.14 focusx=0.54 focusy=0.433
ethan: "Три зелёных лампы. Я даже сфотографировал. Отец никогда не поверит."
else
show anna serious scale=1.38 focusx=0.44 focusy=0.318
anna: "Остальные узлы летят как есть. Ветер с востока, окно на старт — девяносто секунд."
end
hide all
bg deck scale=1.42 focusx=0.36 focusy=0.75
if doneAero == 1
"Крылья больше не клюют вниз. Наш бумажный самолётик на приборной панели повторил движение."
elif doneSteering == 1
"Игорь кладёт ладонь на рычаг. Нос челнока послушно поворачивается к первой арке."
end
"Катапульта вздрагивает. У поручня уже нет колокола. На его месте светлый круг."
menu numbered=false title="Тяга {gliderSpeed} · Доверие {teamTrust} · Репутация {reputation}"
choice "Собрать экипаж у люка"
 goto sc17_TeamBriefing
choice "Ещё раз пройтись с ключом"
 goto sc18_WingCheck
end

# Слово капитана
scene sc17_TeamBriefing
hide all
bg deck
show ethan neutral scale=1.18 focusx=0.54 focusy=0.414
ethan: "Если связь ляжет, стучите по трубам. Один раз — держим. Два — уходим вверх. Три…"
show igor scale=1.38 focusx=0.5 focusy=0.318
igor: "Три — возвращаемся домой. Запомнил."
menu numbered=false title="Кому отдать резервную рацию?"
choice "Игорю, на случай перегрева"
 set teamTrust = teamTrust + 8
 goto sc19_RivalTaunt
choice "Судьям, для общей связи"
 set teamTrust = teamTrust + 5
 set reputation = reputation + 7
 goto sc19_RivalTaunt
choice "Оставить рацию Игорю и проверить контргайку"
 set teamTrust = teamTrust + 3
 goto sc18_WingCheck
end

# Один оборот
scene sc18_WingCheck
hide all
bg hangar scale=1.2 focusx=0.27 focusy=0.68
show ethan work scale=1.38 focusx=0.54 focusy=0.318
ethan: "Вот и наш свист. Контргайку на тяге кто-то накрутил задом наперёд."
show igor scale=1.1 focusx=0.5 focusy=0.452
igor: "Ты. Вчера. В половине четвёртого. Я даже записал, чтобы утром спросить зачем."
menu numbered=false title="До старта полминуты"
choice "Попросить проверить за мной"
 set gliderSpeed = gliderSpeed + 4
 set teamTrust = teamTrust + 4
 goto sc19_RivalTaunt
choice "Протянуть самому"
 set gliderSpeed = gliderSpeed + 6
 goto sc19_RivalTaunt
choice "Проверить крепление и без задержек идти к старту"
 set gliderSpeed = gliderSpeed + 4
 set teamTrust = teamTrust + 1
 goto sc21_RaceStart
end

# Соседняя дорожка
scene sc19_RivalTaunt
hide all
bg deck scale=1.48 focusx=0.65 focusy=0.41
show val scale=1.5 focusx=0.44 focusy=0.26
val: "Росс, у вас на хвосте ценник. Покупатель уже нашёлся?"
show ethan neutral scale=1 focusx=0.54 focusy=0.5
ethan: "А у тебя на правой лыже лёд."
"Улыбка Крофта гаснет. Он смотрит налево. По правому борту у него слепая зона."
if evidence == 1
"На судейском пульте мигает номер нашего обращения. Дежурный поднял обе карты."
elif evidence == 2
"Анна придерживает планшет с копией карты. Мы не стали объявлять обвинение без проверки."
end
menu numbered=false title="Микрофон открыт"
choice "Подсказать, где сбить лёд"
 set teamTrust = teamTrust + 3
 set reputation = reputation + 10
 goto sc20_CalmResponse
choice "Предложить спор на финиш"
 set gliderSpeed = gliderSpeed + 4
 set reputation = reputation - 3
 goto sc20_FieryResponse
end

# Открытая частота
scene sc20_CalmResponse
hide all
bg deck scale=1.32 focusx=0.4 focusy=0.32
show val grateful scale=1 focusx=0.44 focusy=0.5
val: "Вижу. Спасибо. Слушай, в каньоне у меня вчера дважды пропадал сигнал. Ваш штурман был прав."
show anna scale=1.18 focusx=0.44 focusy=0.414
anna: "Слышал, Итан? Жаль, что у меня нет этого на бумаге."
menu numbered=false title="Ответ Крофту"
choice "Сохранить запись для Анны"
 set teamTrust = teamTrust + 4
 set reputation = reputation + 3
 goto sc21_RaceStart
choice "Узнать скорость встречного ветра"
 set gliderSpeed = gliderSpeed + 3
 goto sc21_RaceStart
end

# Цена пари
scene sc20_FieryResponse
hide all
bg deck scale=1.1 focusx=0.55 focusy=0.55
show val scale=1.18 focusx=0.44 focusy=0.414
val: "Если обойдёшь меня, я сам приеду красить вашу посудину. А если проиграешь?"
show ethan joy scale=1.14 focusx=0.54 focusy=0.433
ethan: "Поставлю тебе второе зеркало. Правое."
menu numbered=false title="Зафиксировать пари"
choice "Пожать руку перед камерами"
 set reputation = reputation + 6
 goto sc21_RaceStart
choice "Попросить Анну засечь время"
 set gliderSpeed = gliderSpeed + 2
 set teamTrust = teamTrust + 2
 goto sc21_RaceStart
end

# IV   Отрыв
scene sc21_RaceStart
hide all
bg race
music chase loop
"Трос уходит из-под ног. Два удара сердца мы висим неподвижно, а потом весь архипелаг Целестия рвётся вверх."
show anna serious scale=1.38 focusx=0.44 focusy=0.318
anna: "До первой арки восемь секунд. Выше облаков боковой ветер. Под ними нас потянет в ложбину."
if boost == 1
show igor anxious scale=1.1 focusx=0.5 focusy=0.452
igor: "На форсаже открою клапан. Итан, не забудь про красную черту!"
end
menu numbered=false title="Тяга {gliderSpeed} · Доверие {teamTrust} · Репутация {reputation}"
choice "Рвануть над облаками"
 goto sc22_BoostStart
choice "Спланировать в ложбину"
 goto sc22_GlideStart
end

# Верхняя дуга
scene sc22_BoostStart
hide all
bg race scale=1.2 focusx=0.27 focusy=0.68
if teamTrust >= 25
show igor scale=1.1 focusx=0.5 focusy=0.452
igor: "Я уже у клапана. Тебе даже оборачиваться не надо."
set gliderSpeed = gliderSpeed + 2
hide all
end
"Стрелка скрывается за красной риской. Слышу, как Игорь считает сквозь зубы."
if boost == 1
set gliderSpeed = gliderSpeed + 3
show igor scale=1 focusx=0.5 focusy=0.5
igor: "Ограничителя нет, можем взять ещё три деления!"
end
menu numbered=false title="Девять тысяч оборотов"
choice "Подать знак Игорю"
 set gliderSpeed = gliderSpeed + 6
 set teamTrust = teamTrust + 4
 goto junction
choice "Держать до отсечки"
 set gliderSpeed = gliderSpeed + 9
 set teamTrust = teamTrust - 4
 goto junction
choice "Сбросить обороты и проверить сигнал в эфире"
 set gliderSpeed = gliderSpeed + 2
 set teamTrust = teamTrust + 3
 goto signal
choice "Попросить Игоря проверить показания тяги"
 goto heatWarning
end

# Под облаками
scene sc22_GlideStart
hide all
bg race scale=1.48 focusx=0.65 focusy=0.41
show igor relieved scale=1 focusx=0.5 focusy=0.5
igor: "Смотри, облака совсем рядом. Как будто снег на подоконнике. Я, кажется, впервые смотрю вниз."
if practice == 1
"Игорь приподнимает шторку на секунду, затем снова переводит взгляд на приборы. Два коротких стука по стойке."
elif practice == 2
"Щель в шторке он расширил сам. Теперь за её краем видна не глубина, а линия горизонта."
end
show anna scale=1.18 focusx=0.44 focusy=0.414
anna: "Впереди развилка. Там висит почтовый семафор."
menu numbered=false title="Выход из ложбины"
choice "Пусть Игорь ведёт по приборам"
 set gliderSpeed = gliderSpeed + 3
 set teamTrust = teamTrust + 7
 goto junction
choice "Поймать поток у стены"
 set gliderSpeed = gliderSpeed + 6
 set teamTrust = teamTrust + 1
 goto junction
choice "Подняться к внешним бакенам, не заходя на развилку"
 set gliderSpeed = gliderSpeed + 2
 set teamTrust = teamTrust + 3
 goto buoys
choice "Сверить курс в полосе тумана"
 goto fogBank
end

# Дрожащая стрелка
scene heatWarning
hide all
bg race scale=1.2 focusx=0.36 focusy=0.58
"От толчка штурманский карандаш скатывается под приборы. На шкале тяги стрелка прыгает, будто не может выбрать деление."
show igor anxious scale=1.14 focusx=0.5 focusy=0.43
igor: "Красная черта настоящая. А вот стрелка дрожит. Можно проверить резервный датчик, но придётся пройти участок без разгона."
show ethan neutral scale=1.1 focusx=0.54 focusy=0.45
ethan: "Мне не нравится лететь быстрее, чем приборы успевают думать."
menu numbered=false title="Верхняя дуга"
choice "Снять нагрузку и дождаться ровных показаний"
 goto heatBleed
choice "Сравнить показания резервного датчика"
 goto heatReserve
end

# Тихий участок
scene heatBleed
hide all
bg race scale=1.14 focusx=0.45 focusy=0.56
set heatCheck = 1
set gliderSpeed = gliderSpeed + 2
set teamTrust = teamTrust + 6
"Гул становится ниже. Соседний борт проходит вперёд, оставляя за собой длинную белую полосу."
show igor relieved scale=1.1 focusx=0.5 focusy=0.452
igor: "Есть ровные показания. Если придётся маневрировать у рифов, я теперь знаю, что успею."
menu numbered=false title="Вернуть курс"
choice "Продолжить к семафору"
 goto junction
choice "Проверить пропавший позывной"
 goto signal
end

# Дублирующая шкала
scene heatReserve
hide all
bg race scale=1.32 focusx=0.62 focusy=0.44
set heatCheck = 2
set gliderSpeed = gliderSpeed + 5
set reputation = reputation + 2
"Игорь сверяет показания с круглой шкалой под панелью. Резервный прибор показывает норму, но не обещает нам лишней скорости."
show igor scale=1 focusx=0.5 focusy=0.5
igor: "Если стрелка снова запляшет, поверим этой. Я пометил её мелом."
menu numbered=false title="Выбрать следующий ориентир"
choice "Встретить соперника у развилки"
 goto junction
choice "Подняться к внешним бакенам"
 goto buoys
end

# Белая стена
scene fogBank
hide all
bg raceFog
"Облако на секунду закрывает семафор. За стеклом бело, и даже полоска рельса теряется из виду."
show anna serious scale=1.1 focusx=0.44 focusy=0.45
anna: "Скорость по приборам есть, ориентир потерян. Можем выслушать сигналы бакенов или подняться до их верхушек."
show igor anxious scale=1.14 focusx=0.5 focusy=0.43
igor: "Я бы предпочёл услышать, где мы, раньше, чем это увидим."
menu numbered=false title="Ориентирование в тумане"
choice "Остаться на курсе и сравнить сигналы"
 goto fogEcho
choice "Набрать высоту до видимых отметок"
 goto fogMarkers
end

# Дальний звон
scene fogEcho
hide all
bg raceFog scale=1.2 focusx=0.32 focusy=0.58
set fogCheck = 1
set gliderSpeed = gliderSpeed + 1
set teamTrust = teamTrust + 5
"Слева раздаётся короткий звон, справа — два. Анна ставит на планшете две точки."
show anna serious scale=1.18 focusx=0.44 focusy=0.414
anna: "Мы между бакенами. Теперь направление известно без видимости. Но ещё один звук явно не от них."
menu numbered=false title="Что слышно в тумане?"
choice "Разобраться с посторонним сигналом"
 goto signal
choice "Выйти к известному семафору"
 goto junction
end

# Верхушки столбов
scene fogMarkers
hide all
bg race scale=1.38 focusx=0.61 focusy=0.34
set fogCheck = 2
set gliderSpeed = gliderSpeed + 4
set teamTrust = teamTrust + 2
"Облако остаётся снизу. Над его кромкой торчат три золотых наконечника, как мачты затопленного города."
show anna joy scale=1.1 focusx=0.44 focusy=0.452
anna: "Вижу внешнюю дугу. Если не поддадимся течению, выйдем прямо к ней."
menu numbered=false title="Маршрут виден"
choice "Следовать внешней дуге"
 goto buoys
choice "Спуститься к семафору"
 goto junction
end

# Жёлтый семафор
scene junction
hide all
bg race scale=1.32 focusx=0.4 focusy=0.32
if rescue == 1
show anna serious scale=1.18 focusx=0.44 focusy=0.414
anna: "Мы опять у семафора. Теперь за нами чисто. До закрытия каньона один проход!"
elif radio == 1
show igor anxious scale=1.38 focusx=0.5 focusy=0.318
igor: "Сигнал повторяется. Кто-то стучит по трубе. Два удара, пауза. Два удара."
else
bg race scale=1.36 focusx=0.74 focusy=0.28
"За кормой затихает знакомый свист. В зеркале у Крофта горит один синий габарит вместо двух."
end
if chart == 1
if rescue == 1
menu numbered=false title="Развилка  ·  Маяк"
choice "Войти в каньон"
 goto sc23_CanyonObstacle
choice "Через почтовую ветку"
 goto post
end
elif radio == 1
menu numbered=false title="Развилка  ·  Маяк"
choice "Войти в каньон"
 goto sc23_CanyonObstacle
choice "Через почтовую ветку"
 goto post
choice "Развернуться за Крофтом"
 goto tow
end
else
menu numbered=false title="Развилка  ·  Маяк"
choice "Войти в каньон"
 goto sc23_CanyonObstacle
choice "Через почтовую ветку"
 goto post
choice "Проверить сигнал в эфире"
 goto signal
end
end
else
if rescue == 1
menu numbered=false title="Развилка  ·  Маяк"
choice "Войти в каньон"
 goto sc23_CanyonObstacle
choice "Вдоль внешних бакенов"
 goto buoys
end
elif radio == 1
menu numbered=false title="Развилка  ·  Маяк"
choice "Войти в каньон"
 goto sc23_CanyonObstacle
choice "Вдоль внешних бакенов"
 goto buoys
choice "Развернуться за Крофтом"
 goto tow
end
else
menu numbered=false title="Развилка  ·  Маяк"
choice "Войти в каньон"
 goto sc23_CanyonObstacle
choice "Вдоль внешних бакенов"
 goto buoys
choice "Проверить сигнал в эфире"
 goto signal
end
end
end

# Чужой позывной
scene signal
hide all
bg race scale=1.1 focusx=0.55 focusy=0.55
set radio = 1
show val concerned scale=1.5 focusx=0.44 focusy=0.26
val: "…вижу два пути… правую лыжу заклинило… Кто слышит, отзовитесь!"
if reputation >= 20
set chart = 1
show val concerned scale=1.1 focusx=0.44 focusy=0.452
val: "Росс, это ты? Лови частоту аварийной почтовой ветки. Ты её всем передашь, я знаю."
else
show anna serious scale=1 focusx=0.44 focusy=0.5
anna: "Диспетчер требует подтверждение от капитана академии. Доступ к его данным закрыт."
end
menu numbered=false title="Крофт теряет высоту"
choice "Идти на помощь сейчас"
 goto tow
choice "Вызвать спасателей и вернуться к развилке"
 set teamTrust = teamTrust + 2
 set reputation = reputation + 4
 goto junction
end

# Обратный курс
scene tow
hide all
bg race
set rescue = 1
set radio = 1
set reputation = reputation + 12
show anna serious scale=1.5 focusx=0.44 focusy=0.26
anna: "У нас один буксир и два крюка. Возьмёшь за левый — потеряем скорость. Правый прямо над обрывом."
show igor anxious scale=1 focusx=0.5 focusy=0.5
igor: "Я выйду. Только говорите со мной. Что угодно. Как там наша булка?"
show ethan neutral scale=1.18 focusx=0.54 focusy=0.414
ethan: "Половина у меня в кармане. После финиша разделим на четверых."
menu numbered=false title="Зацепить лыжу и вернуться"
choice "Остаться рядом с Игорем"
 set gliderSpeed = gliderSpeed - 5
 set teamTrust = teamTrust + 13
 goto junction
choice "Вдвоём вытянуть правый трос"
 set gliderSpeed = gliderSpeed - 2
 set teamTrust = teamTrust + 9
 goto junction
choice "Закрепить левый трос и сразу идти к воротам"
 set gliderSpeed = gliderSpeed - 4
 set teamTrust = teamTrust + 11
 goto sc23_CanyonObstacle
end

# Запасной коридор
scene buoys
hide all
bg race scale=1.2 focusx=0.27 focusy=0.68
"На каждом бакене нарисована стрелка. На последнем — два кружка и чёрточка."
show anna scale=1 focusx=0.44 focusy=0.5
anna: "Почтовый код! Могу открыть обход. Но придётся сбросить скорость."
menu numbered=false title="Боковой вход"
choice "Нырнуть в почтовый тоннель"
 set gliderSpeed = gliderSpeed - 2
 set teamTrust = teamTrust + 2
 goto post
choice "Резко срезать к воротам"
 set gliderSpeed = gliderSpeed + 3
 set teamTrust = teamTrust - 2
 goto sc23_CanyonObstacle
choice "Проверить бакен, который сорвало с крепления"
 goto buoyDrift
end

# Перевёрнутый бакен
scene buoyDrift
hide all
bg race scale=1.42 focusx=0.67 focusy=0.51
"Один из бакенов качается на тросе. Его стрелка указывает не на коридор, а прямо в облака."
show anna serious scale=1.14 focusx=0.44 focusy=0.433
anna: "Если следующий экипаж примет эту стрелку за знак, уйдёт не туда. Можно передать номер диспетчеру или обходить его и не терять окно."
menu numbered=false title="Сбитый ориентир"
choice "Отправить координаты и предупредить участников"
 goto buoyMessage
choice "Запомнить номер бакена и уйти к почте"
 set beaconCheck = 2
 set gliderSpeed = gliderSpeed + 2
 goto post
end

# Общий канал
scene buoyMessage
hide all
bg race scale=1.1 focusx=0.5 focusy=0.5
set beaconCheck = 1
set reputation = reputation + 5
set teamTrust = teamTrust + 3
"В радио щёлкает ответ. Диспетчер вносит поправку в карту, а над коридором вспыхивает предупредительный огонь."
show igor relieved scale=1.1 focusx=0.5 focusy=0.452
igor: "Слышал? Второй экипаж уже принял предупреждение. Хоть кто-то не повторит наш крюк."
menu numbered=false title="Окно ещё открыто"
choice "Продолжить в почтовый проход"
 goto post
choice "Выйти прямо к каньону"
 goto sc23_CanyonObstacle
end

# Станция «Маяк»
scene post
hide all
bg race scale=1.48 focusx=0.65 focusy=0.41
"Семафор мигнул зелёным. За аркой — крошечный перрон и полная сумка писем. Первое на имя ректора."
show igor scale=1.18 focusx=0.5 focusy=0.414
igor: "Смотри на дату. Они тут с прошлого семестра!"
show anna scale=1.38 focusx=0.44 focusy=0.318
anna: "Транспортное кольцо вернёт нас к каньону. У нас есть секунд пять."
menu numbered=false title="Старая почта"
choice "Забрать письма на борт"
 set teamTrust = teamTrust + 5
 set reputation = reputation + 6
 goto mail
choice "Выйти в поток за поездом"
 set gliderSpeed = gliderSpeed + 6
 goto sc23_CanyonObstacle
end

# Сумка почтальона
scene mail
hide all
bg race scale=1.32 focusx=0.4 focusy=0.32
set marks = 1
"На казённом конверте синий штамп «Стипендиальная комиссия». Мне вдруг очень хочется, чтобы он ещё полгода полежал на перроне."
show ethan neutral scale=1.38 focusx=0.54 focusy=0.318
ethan: "Игорь, убери подальше. Если открою сейчас, можешь сразу высаживать меня здесь."
menu numbered=false title="До рифов три секунды"
choice "Закрепить под сиденьем"
 set gliderSpeed = gliderSpeed + 2
 goto sc23_CanyonObstacle
choice "Передать Анне"
 set teamTrust = teamTrust + 3
 goto sc23_CanyonObstacle
end

# Пять ворот
scene sc23_CanyonObstacle
hide all
bg race scale=1.1 focusx=0.55 focusy=0.55
if doneSteering == 1
set reputation = reputation + 1
"Судейский пост принял сигнал с нашего стенда. За проверку рулей начислили балл экипажу."
end
show anna serious scale=1.1 focusx=0.44 focusy=0.452
anna: "Впереди каменные рифы. Золотые створы безопасны. Перестраивайся заранее, можно проскочить четыре из пяти."
if heatCheck == 1
"Игорь смотрит на успокоившуюся шкалу и кивает: к виражам готовы."
elif heatCheck == 2
"У резервной шкалы видна свежая меловая отметка. Игорь следит за ней."
end
if fogCheck == 1
"Из тумана доносится знакомый звон. Анна отмечает на карте, где пройдёт первая створка."
elif fogCheck == 2
"Золотые верхушки бакенов остаются позади. Анна сверяет их с пятью створами."
end
if beaconCheck == 1
"Диспетчер благодарит за сообщение о бакене и повторяет исправленное направление."
elif beaconCheck == 2
"Анна вписывает номер перевёрнутого бакена на полях. Передадим судье после финиша."
end
set chance = gliderSpeed + teamTrust - 25 + doneSteering * 5
if chance > 95
set chance = 95
end
"Автопилот оценивает шанс в {chance}%. Можно пройти вручную."
game rift difficulty=2 result=roll
if roll == 101
goto sc23_RaceGood
elif roll <= 0
goto sc23_RaceBad
elif roll <= chance
goto sc23_RaceGood
else
goto sc23_RaceBad
end

# Чистый проход
scene sc23_RaceGood
hide all
bg race
show ethan joy scale=1.14 focusx=0.54 focusy=0.433
ethan: "На выходе ни царапины! Стоп. А куда делась наша тень?"
show anna joy scale=1.18 focusx=0.44 focusy=0.414
anna: "Она на облаках. Мы выше трассы, Итан. У нас запас высоты в целую башню."
menu numbered=false title="Потратить высоту"
choice "На финишный разгон"
 set gliderSpeed = gliderSpeed + 12
 goto sc24_EndingCalculation
choice "На общий вираж"
 set gliderSpeed = gliderSpeed + 7
 set teamTrust = teamTrust + 6
 goto sc24_EndingCalculation
end

# Аварийный парус
scene sc23_RaceBad
hide all
bg race scale=1.2 focusx=0.27 focusy=0.68
if doneAero == 1
"Крыло принимает удар. Лёгкая рама пружинит и возвращает нас на рельс. Сохраняем три деления тяги."
set gliderSpeed = gliderSpeed + 3
end
"Каменная крошка барабанит по днищу. Ветер вырывает сигнальный флажок. Игорь дёргает кольцо, и над нами хлопает парус."
show igor anxious scale=1.5 focusx=0.5 focusy=0.26
igor: "Вышли! Левый контур горячий. Могу вернуть тягу, если дашь мне секунду."
menu numbered=false title="Последняя прямая"
choice "Дать Игорю время"
 set gliderSpeed = gliderSpeed - 3
 set teamTrust = teamTrust + 6
 goto sc24_EndingCalculation
choice "Дотянуть на правом контуре"
 set gliderSpeed = gliderSpeed + 1
 set teamTrust = teamTrust - 2
 goto sc24_EndingCalculation
end

# V   Третий удар
scene sc24_EndingCalculation
hide all
bg race scale=1.48 focusx=0.65 focusy=0.41
if rescue == 1
show val grateful scale=1.38 focusx=0.44 focusy=0.318
val: "«Буревестник», я снова на рельсе. С меня четыре булки. Но ленту просто так не отдам!"
else
"Диспетчер сообщает, что Крофт на запасной лыже вернулся в гонку. За спиной опять свистят две турбины."
end
if gliderSpeed >= 90
goto sc25_EndVictory
elif teamTrust >= 35
goto sc25_SpecialGrant
else
goto sc25_Conserve
end

# Триумф факультета
scene sc25_EndVictory
hide all
bg deck
music wind loop
"ТРИУМФ ФАКУЛЬТЕТА"
"Лента на секунду закрывает лобовое стекло. Мы первые. В наушниках такой вопль, что я машинально проверяю давление."
show anna joy scale=1.1 focusx=0.44 focusy=0.452
anna: "Генеральный грант наш! Ректор только что списал долги всему экипажу. Итан, ты теперь официально на третьем курсе."
show ethan joy scale=1.14 focusx=0.54 focusy=0.433
ethan: "Есть одна проблема. Я так и не узнал, как сдаётся сопромат."
hide all
bg deck
"На следующей перемене я прикручиваю колокол обратно. Первый удар даёт Анна. Второй — Игорь. А третий слышит весь архипелаг."
menu numbered=false title="После гонки"
choice "Зайти к экипажу"
 goto epilogue
choice "Открыть итоговый протокол"
 goto sc26_Credits
end

# Специальный грант за смелость
scene sc25_SpecialGrant
hide all
bg deck
music wind loop
"СПЕЦИАЛЬНЫЙ ГРАНТ ЗА СМЕЛОСТЬ"
if rescue == 1
"Судьи просят показать телеметрию спасательного разворота. Крофт уже отправил её с обоих бортов."
else
"Створы у финиша вдруг захлопываются. Мы втроём уводим «Буревестник» на ребро и проскальзываем между ними."
end
"Ленту забирает Крофт. Мы пересекаем черту третьими, крыло к крылу с судейским катером. И тут судьи просят повторить наш вираж."
show igor relieved scale=1 focusx=0.5 focusy=0.5
igor: "Да мы бы рады. Только у меня колени ещё на предыдущем остались."
show anna joy scale=1.18 focusx=0.44 focusy=0.414
anna: "Они посмотрели запись. Три человека на одном управлении. Нам дают специальный грант на модернизацию!"
hide all
bg deck
"Колокол возвращают к ужину. Звонить приходится втроём — верёвку забыли на складе."
menu numbered=false title="После гонки"
choice "Зайти к экипажу"
 goto epilogue
choice "Открыть итоговый протокол"
 goto sc26_Credits
end

# Консервация в резерв
scene sc25_Conserve
hide all
bg deck
music wind loop
"КОНСЕРВАЦИЯ В РЕЗЕРВ"
"За сто метров до финиша двигатель тихо выдыхает. Страховочная платформа подхватывает нас так мягко, что Анна даже не роняет карандаш."
show igor scale=1.18 focusx=0.5 focusy=0.414
igor: "Переводят в учебный резерв. Все остаются на курсе. А наш ангар теперь на земле. Знаете, у земли есть свои плюсы."
show ethan neutral scale=1.38 focusx=0.54 focusy=0.318
ethan: "И какие?"
show igor relieved scale=1.1 focusx=0.5 focusy=0.452
igor: "Под ней нет ещё двух километров воздуха."
hide all
bg deck
"Снимаю с колокола бирку. На обороте пишу «Буревестник II». Это первая страница нашего нового чертежа."
menu numbered=false title="После гонки"
choice "Зайти к экипажу"
 goto epilogue
choice "Открыть итоговый протокол"
 goto sc26_Credits
end

# После финиша
scene epilogue
hide all
bg archive scale=1.2 focusx=0.27 focusy=0.68
if marks == 1
"В сумке почтальона нахожу своё письмо. «Уважаемый Итан Росс! Напоминаем о необходимости лично забрать стипендию за май»."
show ethan joy scale=1.14 focusx=0.54 focusy=0.433
ethan: "За май! Я с июня питаюсь булками в долг!"
else
"Анна разворачивает бумажный самолётик. На внутренней стороне крыла — три наши подписи с заявки. Она сохранила их на случай, если я снова засомневаюсь."
end
if rescue == 1
show val grateful scale=1.1 focusx=0.44 focusy=0.452
val: "У вас тут свободно? Я принёс булки. И, пока никто не слышит… Анна, прости меня за тот отчёт."
else
show igor relieved scale=1 focusx=0.5 focusy=0.5
igor: "Капитан, завтра опять в половине четвёртого?"
show ethan neutral scale=1.18 focusx=0.54 focusy=0.414
ethan: "В половине четвёртого дня. С этого семестра мы ещё и спим."
end
menu numbered=false title="Что останется после гонки?"
choice "Подготовить разбор полёта для судей"
 goto afterHearing
choice "Вернуться к чертежам с экипажем"
 goto afterWorkshop
choice "Открыть итоговый протокол"
 goto sc26_Credits
end

# Папка на столе
scene afterHearing
hide all
bg archive scale=1.15 focusx=0.36 focusy=0.55
"На столе лежат расход топлива, список экипажей и пустой лист с подписью «Замечания к трассе»."
show anna serious scale=1.12 focusx=0.44 focusy=0.452
if evidence == 1
anna: "Номер нашего обращения уже в деле. Нужно приложить то, что мы увидели на самой трассе."
elif evidence == 2
anna: "Сохранилась копия старой карты. Можно сравнить её с фактическим маршрутом."
else
anna: "Мы видели расхождение, но не знаем, кто внёс изменения. Так и напишем."
end
if beaconCheck == 1
"В записи диспетчера сохранилось предупреждение о сбитом бакене."
elif beaconCheck == 2
"Анна достаёт планшет. На полях записан номер сбитого бакена."
end
if rescue == 1
"На втором листе Крофт отмечает место, где мы развернулись за его бортом."
end
menu numbered=false title="Куда пойдёт разбор?"
choice "Сделать открытый разбор для всех экипажей"
 goto afterPublicReport
choice "Передать замечания судьям с картой и записями"
 goto afterPrivateNote
end

# Открытая доска
scene afterPublicReport
hide all
bg archive scale=1.2 focusx=0.25 focusy=0.58
"На доске рядом с результатами гонки появляется схема опасных участков. Не список виноватых, а список того, что можно проверить."
show anna joy scale=1.1 focusx=0.44 focusy=0.452
anna: "В следующий раз штурманы придут сюда до старта. Не после."
if rescue == 1
show val grateful scale=1.1 focusx=0.44 focusy=0.452
val: "И добавьте мой борт. Если уже говорим о слепых зонах, то о всех."
end
menu numbered=false title="Чем закончить день?"
choice "Пригласить младшие курсы на открытый разбор в мастерской"
 goto afterOpenLab
choice "Оставить схему и закрыть журнал"
 goto sc26_Credits
end

# Письмо в комиссию
scene afterPrivateNote
hide all
bg archive scale=1.32 focusx=0.6 focusy=0.52
"Складываем карту и замечания в обычный конверт. В копии оставляем факты и номера участков, без догадок о чьих-либо намерениях."
show ethan neutral scale=1.1 focusx=0.54 focusy=0.452
ethan: "Пусть комиссия проверит, что было на самом деле. А нам пора понять, что делать с нашим бортом."
menu numbered=false title="Последнее решение"
choice "Сохранить выводы в новом чертеже"
 goto afterSketch
choice "Закрыть итоговый протокол"
 goto sc26_Credits
end

# После звонка
scene afterWorkshop
hide all
bg hangar
"На верстаке лежит тот самый карандаш, которым я вписал три подписи в одну строку."
show igor relieved scale=1.1 focusx=0.5 focusy=0.452
if practice == 1
igor: "Сигналы по стойке стоит сохранить. На гонке они пригодились."
elif practice == 2
igor: "Шторку сделаем постоянной. Пусть каждый сам выбирает, сколько видеть."
else
igor: "Составим памятку для следующего экипажа? Только не из трёх страниц мелкого шрифта."
end
show anna scale=1.1 focusx=0.44 focusy=0.452
anna: "Учебный борт всё-таки учебный. Результаты гонки не отменяют этого."
menu numbered=false title="Как распорядиться опытом?"
choice "Подготовить открытое занятие для первокурсников"
 goto afterOpenLab
choice "Начать новый чертёж своего экипажа"
 goto afterSketch
end

# Первый урок
scene afterOpenLab
hide all
bg hangar scale=1.18 focusx=0.48 focusy=0.5
"На следующее утро трое первокурсников стоят у верстака. Один смотрит на схему так, как вчера на неё смотрел Игорь."
show igor relieved scale=1.1 focusx=0.5 focusy=0.452
igor: "Если чего-то боитесь, скажите заранее. Это часть инструктажа, а не повод уходить."
"На последней странице памятки я рисую три пустых поля для имён. Пусть у нового экипажа будет своё место."
goto sc26_Credits

# Лист без бирки
scene afterSketch
hide all
bg hangar scale=1.3 focusx=0.36 focusy=0.6
"Игорь кладёт чистую бумагу на верстак. Анна переносит на неё отмеченные участки маршрута."
if heatCheck > 0
"Отдельно оставляем место для резервной шкалы: её показания пригодились на верхней дуге."
end
show ethan work scale=1.1 focusx=0.54 focusy=0.452
ethan: "Начнём с того, что сегодня чуть не подвело. Остальное потом."
"В углу чертежа вместо номера аукционного лота теперь стоит дата. И три подписи."
goto sc26_Credits

# Бортовой журнал
scene sc26_Credits
hide all
bg deck scale=1.48 focusx=0.65 focusy=0.41
"Тяга · {gliderSpeed}    Доверие · {teamTrust}    Репутация · {reputation}"
"Небесный семестр  /  КГУ, 2026. Движок Ильи Барило. Спасибо за полёт!"
music stop
set gliderSpeed = 50
set teamTrust = 10
set reputation = 10
set doneEngine = 0
set doneSteering = 0
set doneAero = 0
set mask = 0
set chart = 0
set radio = 0
set rescue = 0
set boost = 0
set roll = 0
set chance = 0
set marks = 0
set evidence = 0
set practice = 0
set heatCheck = 0
set fogCheck = 0
set beaconCheck = 0
menu numbered=false title="Повторить полёт?"
choice "Новая история"
 goto sc01_Prologue
choice "На обложку"
 goto title
end
`;
