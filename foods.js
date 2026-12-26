// Everyday foods: name | kcal per 100 g | protein per 100 g | usual portions in grams | other words to find it by.
// Values: McCance and Widdowson's Composition of Foods Integrated Dataset 2021, Public Health England.
// Contains public sector information licensed under the Open Government Licence v3.0.
// The three marked typical are middle values from UK packets. The short names and portion sizes at the top are this app's own; portions are typical, not exact.
const FOODS={top:305,text:`Boiled egg|143|14.1|egg 50;large egg 57|hard soft
Poached egg|149|13.3|egg 50;large egg 57
Fried egg|200|14.7|egg 50;large egg 57
Scrambled egg, plain|152|14.6|2 eggs 100;3 eggs 150|scrambled eggs
Scrambled egg, milk added|237|11|2 eggs 120;3 eggs 180|scrambled eggs
Omelette, plain|191|10.9|2-egg omelette 120;3-egg omelette 180
Omelette, cheese|268|15.9|2-egg omelette 150;3-egg omelette 210
Egg|131|12.6|egg 50;large egg 57|whole
Egg white, cooked|52|13|egg white 33|whites
Tuna in brine or spring water, drained|109|24.9|can 102;small can 60|tinned canned
Tuna in sunflower oil, drained|159|25.4|can 102;small can 60|tinned canned
Tuna steak, baked|136|32.3|steak 140
Chicken breast, grilled or baked|148|32|breast 130;half breast 65|cooked roast
Chicken breast, raw|106|24|breast 165;large breast 220|uncooked
Chicken thigh meat, raw, no skin|109|20.9|thigh 90|uncooked boneless
Chicken thigh meat, roasted, no skin|196|24.4|thigh 70|cooked boneless dark
Chicken drumstick, roasted, with skin|185|25.8|drumstick 60
Roast chicken with skin|218|26.3|serving 120
Roast chicken, no skin|177|27.3|serving 120
Chicken slices, sandwich|114|23.2|slice 15;3 slices 45|cold ham deli
Fried chicken pieces, takeaway|267|18.5|piece 110;2 pieces 220|kfc southern
Breaded chicken pieces, oven baked|256|14.4|serving 100;5 pieces 90|nuggets goujons dippers
Breaded chicken breast steak, baked|234|17.7|steak 95
Chicken wings, barbecued|274|27.4|3 wings 90;6 wings 180
Turkey breast, grilled|155|35|breast 130|cooked
Turkey breast, raw|105|24.4|breast 150|uncooked
Turkey mince, cooked|176|28.6|serving 125
Turkey slices, sandwich|114|23|slice 15;3 slices 45
Beef mince, raw, average fat|225|19.7|serving 125;half pack 250|uncooked
Beef mince, raw, extra lean (5% fat)|130|21.9|serving 125;half pack 250|uncooked
Beef mince, cooked|209|21.8|serving 125
Beef mince, cooked, extra lean (5% fat)|137|24.7|serving 125
Rump steak, grilled, fat trimmed|177|31|steak 170;large steak 220|beef
Sirloin steak, grilled medium-rare, fat trimmed|176|26.6|steak 170;large steak 220|beef
Fillet steak, grilled, fat trimmed|188|29.1|steak 150|beef
Rump steak, raw, lean|125|22|steak 225|beef uncooked
Sirloin steak, raw, lean|135|23.5|steak 225|beef uncooked
Stewing steak, cooked, lean|185|32|serving 140|beef stew braised diced
Stewing steak, raw, lean|122|22.6|serving 175|beef diced uncooked
Roast beef, lean|175|32.2|slice 45;3 slices 135|topside
Corned beef|205|25.9|slice 40;half tin 170
Beef burger, grilled|229|18.3|burger 80;quarter pounder 90
Lamb mince, raw|196|19.1|serving 125|uncooked
Lamb mince, cooked|208|24.4|serving 125
Lamb leg steak, grilled, lean|198|29.2|steak 120
Lamb chop, grilled, lean|213|29.2|chop 70;2 chops 140
Bacon, back, grilled|287|23.2|rasher 25;2 rashers 50
Bacon, streaky, grilled|337|23.8|rasher 14;3 rashers 42
Pork sausage, grilled|294|14.5|sausage 45;2 sausages 90
Pork sausage, reduced fat, grilled|160|16.2|sausage 45;2 sausages 90
Beef sausage, grilled|265|17.2|sausage 45;2 sausages 90
Vegetarian sausage|179|14.9|sausage 45;2 sausages 90|veggie
Ham|107|18.4|slice 23;2 slices 46
Pork chop, grilled, lean|194|35.1|chop 120
Pork fillet, grilled, lean|152|36.3|serving 120|tenderloin
Salami|438|20.9|slice 5;5 slices 25|pepperoni
Chorizo|395|24|serving 30
Salmon, grilled or baked|239|24.6|fillet 110;large fillet 150|cooked
Salmon, raw|217|20.4|fillet 130|uncooked
Smoked salmon|184|22.8|serving 50;pack 100
Tinned pink salmon, drained|138|23.6|half can 75;can 150|canned
Cod, baked|100|23.9|fillet 120|white fish
Cod, raw|75|17.5|fillet 140|white fish uncooked
Haddock, grilled|98|23.9|fillet 120|white fish
Battered cod, chip shop|240|16.8|medium fish 180;large fish 225|chippy
Fish fingers, grilled or baked|223|14.3|finger 28;3 fingers 84;5 fingers 140
Sardines in brine, drained|170|22.1|tin 90|canned
Sardines in tomato sauce|175|18.5|tin 120|canned
Smoked mackerel|301|21.1|fillet 75
Prawns, cooked|70|15.4|serving 80;pack 150
King prawns, cooked|68|16.2|serving 80;pack 150
White rice, boiled|131|2.8|serving 180;small 125;large 250|cooked long grain
White rice, dry weight|355|6.7|serving 75;large 100|uncooked raw long grain
Basmati rice, boiled|117|2.8|serving 180;small 125;large 250|cooked
Basmati rice, dry weight|351|8.1|serving 75;large 100|uncooked raw
Microwave rice pouch, plain|161|4.1|half pouch 125;whole pouch 250|ready cooked
Brown rice, boiled|132|3.6|serving 180;small 125|cooked wholegrain
Brown rice, dry weight|333|7.7|serving 75;large 100|uncooked raw wholegrain
Egg fried rice, takeaway|186|4.3|half tub 150;tub 300
Pasta, boiled|169|5.5|serving 180;large 250|cooked penne fusilli
Pasta, dry weight|343|11.3|serving 75;large 100|uncooked raw penne fusilli spaghetti
Spaghetti, boiled|141|4.4|serving 180;large 250|cooked pasta
Wholewheat spaghetti, boiled|134|5.2|serving 180|cooked pasta wholemeal
Egg noodles, boiled|166|5.8|serving 150|cooked
Egg noodles, dry weight|338|12|nest 50|uncooked
Rice noodles, boiled|89|1.9|serving 150|cooked
Couscous, cooked|178|7.2|serving 150
Boiled potatoes|74|1.8|serving 175;large 250
Potatoes, raw, peeled|82|1.9|serving 200;large 350|uncooked
Jacket potato, with skin|97|2.5|medium 180;large 250|baked
Mashed potato with butter|102|1.9|serving 180;scoop 60|mash
Roast potatoes|161|2.6|potato 60;3 potatoes 180
Chips, from the chip shop|214|3.5|small 200;regular 300|takeaway
Fries, fast food|290|3.5|small 80;medium 115;large 150|french mcdonalds
Oven chips, baked|189|3.2|serving 165;large 250
Potato wedges|176|2.8|serving 135
Sweet potato, raw|87|1.2|medium 200|uncooked
Sweet potato, boiled|58|1.7|serving 150
White bread, sliced|219|7.9|medium slice 36;2 medium slices 72;thick slice 44
White toast|267|9.7|medium slice 31;2 medium slices 62;thick slice 38|bread
Wholemeal bread|217|9.4|medium slice 36;2 medium slices 72;thick slice 44|brown
Wholemeal toast|255|11.2|medium slice 31;2 medium slices 62;thick slice 38|brown bread
Granary bread|237|9.6|medium slice 36;2 medium slices 72|malted
Seeded bread|270|9.9|slice 44;2 slices 88
White roll or bap|254|9.3|roll 55|bun
Wholemeal roll|244|10.4|roll 55|bun
Bagel, plain|273|10|bagel 85
Pitta bread, white|255|9.1|pitta 60;mini 30
Naan bread|285|7.8|half 65;naan 130
Tortilla wrap|285|7.8|wrap 62;small wrap 40
Chapati|328|8.1|chapati 55|roti
Garlic bread|348|7|2 slices 45;half baguette 85
Crumpet, toasted|207|6.9|crumpet 50;2 crumpets 100
Croissant|373|8.3|croissant 50
English muffin, toasted|261|11.3|muffin 62
Weetabix or wheat biscuits|332|10.5|biscuit 19;2 biscuits 38;3 biscuits 57|cereal weetbix
Porridge oats, dry|381|10.9|serving 40;large 60|oatmeal
Porridge, made with milk and water|72|3.1|bowl 225
Porridge, made with water|47|1.4|bowl 225
Corn flakes|376|7.1|bowl 30;large bowl 50|cereal cornflakes
Frosted flakes|350|4.7|bowl 30;large bowl 50|cereal frosties
Rice Krispies type cereal|374|5.7|bowl 30;large bowl 50|puffed
Chocolate rice cereal|375|4.6|bowl 30;large bowl 50|coco pops
Bran flakes|333|9.6|bowl 30;large bowl 50|cereal
Shredded wheat|333|10.9|2 large 45;bowl of minis 45|cereal
Muesli|366|9.2|bowl 50|cereal
Crunchy clusters cereal|399|7.2|bowl 45|granola
Semi-skimmed milk|46|3.5|glass 200;cereal 125;large glass 300;dash in tea 30|ml green
Skimmed milk|34|3.5|glass 200;cereal 125;large glass 300;dash in tea 30|ml red
Whole milk|63|3.4|glass 200;cereal 125;large glass 300;dash in tea 30|ml blue full fat
1% fat milk|41|3.5|glass 200;cereal 125;large glass 300|ml
Soya milk, sweetened|43|3.1|glass 200;cereal 125|ml soy
Soya milk, unsweetened|26|2.4|glass 200;cereal 125|ml soy
Greek style yoghurt, plain|133|5.7|serving 150;pot 125|yogurt
Fat free yoghurt, plain|54|5.4|serving 150;pot 125|yogurt natural
Fat free yoghurt, fruit|59|4.8|pot 125;serving 150|yogurt diet
Whole milk yoghurt, plain|79|5.7|serving 150;pot 125|yogurt natural
Low fat yoghurt, fruit|78|4.2|pot 125|yogurt
Fromage frais, fat free|49|7.7|serving 100
Quark|74|14.6|serving 100;tub 250|soft cheese
Cottage cheese|103|9.4|serving 100;tub 300
Cottage cheese, reduced fat|68|10.6|serving 100;tub 300|low fat
Cheddar cheese|416|25.4|matchbox piece 30;slice 25;grated handful 40
Cheddar, half fat|273|32.7|matchbox piece 30;grated handful 40|cheese
Mozzarella|257|18.6|half ball 62;ball 125|cheese
Feta|250|15.6|serving 50|cheese
Halloumi|313|23.9|2 slices 60;serving 80|cheese
Processed cheese slice|297|17.8|slice 20|burger cheese
Cream cheese, full fat|252|5.3|tablespoon 30|soft philadelphia
Cream cheese, low fat|99|11.9|tablespoon 30|soft philadelphia light
Parmesan|415|36.2|tablespoon 5;serving 20|cheese
Butter|744|0.6|on 1 slice 7;teaspoon 5;tablespoon 14
Spreadable butter, light|547|0.5|on 1 slice 7;teaspoon 5
Low fat spread|354|0.2|on 1 slice 7;teaspoon 5|light margarine
Spread, reduced fat|552|0.4|on 1 slice 7;teaspoon 5|margarine flora
Olive oil|899|0|tablespoon 13.5;teaspoon 4.5
Rapeseed or vegetable oil|899|0|tablespoon 13.5;teaspoon 4.5|cooking
Sunflower oil|899|0|tablespoon 13.5;teaspoon 4.5|cooking
Mayonnaise|686|1.1|tablespoon 15;teaspoon 5|mayo
Mayonnaise, light|288|1|tablespoon 15;teaspoon 5|mayo reduced
Tomato ketchup|115|1.6|tablespoon 17;teaspoon 6;sachet 10|sauce
Brown sauce|88|0.7|tablespoon 17
Salad cream|326|1.5|tablespoon 15
Soy sauce|79|3|tablespoon 18
Chilli sauce|40|1.3|tablespoon 17|hot sauce sweet
Gravy, from granules|30|0.3|small ladle 70;serving 100
Hummus|307|6.8|tablespoon 30;quarter tub 50|houmous
Peanut butter|607|22.8|tablespoon 16;on 1 slice 20|smooth crunchy
Chocolate spread|575|3.3|on 1 slice 20;teaspoon 10|nutella
Jam|261|0.6|teaspoon 7;on 1 slice 15|strawberry
Honey|288|0.4|teaspoon 7;tablespoon 21
White sugar|394|0|teaspoon 4;2 teaspoons 8
Baked beans|81|5|half tin 207;tin 415|beanz
Baked beans, reduced sugar|75|5|half tin 207;tin 415|beanz
Kidney beans, tinned, drained|100|8.6|half tin 120;tin 240
Chickpeas, tinned, drained|129|8.4|half tin 120;tin 240
Red lentils, boiled|102|8.1|serving 150|cooked
Green or brown lentils, boiled|92|7.8|serving 150|cooked
Quorn pieces|73|14|serving 75|chicken vegetarian
Tofu|73|8.1|serving 100
Broccoli, boiled|28|3.3|serving 80|cooked
Carrots, boiled|29|0.5|serving 80|cooked
Carrot, raw|34|0.5|carrot 80
Peas, frozen, boiled|70|5.5|serving 80|cooked
Sweetcorn, tinned|78|2.6|3 tablespoons 80;tin 165
Green beans|24|2.1|serving 80
Cauliflower, boiled|29|1.9|serving 80|cooked
Spinach, raw|16|2.6|handful 30
Spinach, cooked|19|2.2|serving 80
Lettuce|11|1.2|handful 30;side salad 80
Cucumber|14|1|5 slices 30;half 150
Tomato|14|0.5|tomato 85;2 slices 30
Cherry tomatoes|22|1.1|5 tomatoes 75
Red pepper, raw|21|0.8|pepper 160;half 80
Onion, raw|35|1|medium 150;half 75
Mushrooms, raw|7|1|serving 80
Chopped tomatoes, tinned|19|1.1|half tin 200;tin 400
Coleslaw|173|0.8|tablespoon 45;serving 100
Avocado|171|1.8|half 75;whole 150
Banana|81|1.2|medium 100;large 120;small 80
Apple|51|0.6|medium 130;large 180;small 100
Orange|36|0.8|medium 160
Pear|43|0.3|medium 150
Grapes|65|0.7|handful 80;10 grapes 50
Strawberries|30|0.6|7 strawberries 80;serving 150
Blueberries|40|0.9|handful 40;serving 80
Raspberries|25|0.8|serving 80
Mango|48|0.7|serving 80;half 100
Pineapple|45|0.5|slice 80
Kiwi|44|0.8|kiwi 60
Watermelon|31|0.5|slice 200
Peach|33|1|peach 110
Raisins|256|3|small box 28;tablespoon 15
Dates, dried|235|2.4|date 8;3 dates 24
Almonds|554|21.2|handful 25
Cashews, salted|611|20.5|handful 25
Peanuts, salted|602|24.7|handful 25;small bag 50
Mixed nuts|581|23.8|handful 25
Walnuts|688|14.7|handful 25
Crisps|493|6.2|bag 25;big bag 45;sharing bag 150|walkers
Pringles type crisps|519|4.3|serving 30;tube 185
Tortilla chips|504|7.2|handful 30;sharing bag 180|doritos nachos
Popcorn, salted|470|9|small bag 20;cinema medium 90
Popcorn, sweet|469|6.9|small bag 25;cinema medium 120
Milk chocolate|519|7.3|bar 45;4 squares 25;big bar 100|dairy milk cadbury galaxy
Dark chocolate|510|5|2 squares 20;bar 45
Mars type bar|404|4.1|bar 51;fun size 18|chocolate snickers
Chocolate caramel biscuit fingers|495|5|2 fingers 50|twix
Chocolate wafer biscuit|509|5.5|4 fingers 41.5;2 fingers 21|kitkat kit kat
Chocolate malt balls|476|7.6|bag 37|maltesers
Digestive biscuit|463|6.2|biscuit 15;2 biscuits 30
Chocolate digestive|488|6.3|biscuit 17;2 biscuits 34
Chocolate chip cookie|471|5.4|cookie 11;large cookie 60|biscuit
Cream sandwich biscuit|477|5|biscuit 13;2 biscuits 26|custard cream bourbon oreo
Rich tea type biscuit|444|6.4|biscuit 9;2 biscuits 18
Cereal bar with chocolate|436|6|bar 30
Cereal bar, fruit or nut|354|5.6|bar 30
Flapjack|434|5.1|flapjack 75
Jam doughnut|321|5.4|doughnut 75|donut
Ring doughnut, iced|413|5.8|doughnut 70|donut
Chocolate muffin|436|5.5|muffin 110
Blueberry type muffin|375|5|muffin 110
Brownie|506|6.2|brownie 60
Chocolate cake|413|4.5|slice 65
Victoria sponge|354|3.7|slice 60|cake
Cheesecake|264|6.1|slice 100
Vanilla ice cream|169|3.2|scoop 45;2 scoops 90
Marshmallows|327|3.9|5 marshmallows 25|sweets
Chewy sweets|377|0.9|small bag 50|haribo
Fruit pastilles|327|2.8|tube 52|sweets
Hamburger, fast food|246|13.5|burger 100|mcdonalds
Cheeseburger, fast food|254|13.6|burger 115;double 165|mcdonalds
Big Mac|232|13.1|burger 215|mcdonalds burger
Quarter Pounder with cheese|263|16.3|burger 194|mcdonalds burger
Whopper|223|10.4|burger 278|burger king
Chicken burger, fast food|235|12.5|burger 175|mcchicken sandwich
Doner kebab in pitta with salad|248|14.1|regular 350;large 500|donner takeaway
Doner meat only|377|23.5|serving 200|donner kebab takeaway
Shish kebab in pitta with salad|149|13.6|regular 350|takeaway
Pizza, cheese and tomato|272|12.2|slice 80;half 12-inch 200;whole 9-inch 300|margherita
Pizza, meat topped|255|13.2|slice 90;half 12-inch 230|pepperoni takeaway
Pizza, chicken topped|246|13.4|slice 90;half 12-inch 230|takeaway
Chicken curry, takeaway|145|11.7|half tub 175;tub 350|tikka masala korma
Thai green chicken curry|119|8.8|half tub 175;tub 350
Chicken biryani, takeaway|163|8.5|half 250;whole 500
Samosa, vegetable|217|5.1|samosa 60
Samosa, meat|272|11.4|samosa 60|lamb
Onion or vegetable bhaji|238|6.4|bhaji 40|pakora
Spring roll, meat|242|6.5|roll 60
Sausage roll|352|8.4|sausage roll 105;party size 30|greggs
Cornish pasty|278|7|pasty 200|greggs
Beef pie, individual|292|9.2|pie 200|steak
Chicken pie, individual|288|9|pie 200
Scotch egg|241|12|scotch egg 113
Lasagne|180|9.6|serving 350|beef
Lasagne, ready meal|143|7.4|pack 400|beef
Pasta with bolognese|140|6.6|bowl 400|spaghetti meat sauce
Bolognese sauce, lean mince|108|13|serving 200|spaghetti
Chilli con carne|120|9.2|serving 250
Cottage or shepherd's pie|107|5.9|serving 350
Macaroni cheese|183|7.8|serving 300|mac and cheese
Dahl|60|4.9|serving 200|daal lentil curry
Salmon nigiri sushi|152|8.7|piece 35;4 pieces 140
Cream of tomato soup, tinned|51|0.9|half tin 200;tin 400|heinz
Cream of chicken soup, tinned|58|1.7|half tin 200;tin 400|heinz
Vegetable soup, tinned|39|1.4|half tin 200;tin 400|heinz
Orange juice|36|0.9|glass 200;small glass 150|ml
Apple juice|37|0.1|glass 200;small glass 150|ml
Cola|41|0|can 330;bottle 500|ml coke pepsi full sugar
Lemonade|22|0|can 330;glass 250|ml sprite
Cappuccino or latte, small milk|27|2|mug 250;large 350|ml coffee
Coffee with semi-skimmed milk|7|0.6|mug 260|ml
Black coffee|2|0.2|mug 260|ml americano
Tea with semi-skimmed milk|7|0.5|mug 260|ml
Hot chocolate, semi-skimmed milk|74|3.7|mug 250|ml
Lager|24|0.3|pint 568;can 440;bottle 330|ml beer
Bitter|30|0.3|pint 568|ml beer ale
Red wine|76|0.1|175 ml glass 175;250 ml glass 250|ml
White wine, dry|75|0.1|175 ml glass 175;250 ml glass 250|ml
Diet cola|1|0|can 330;bottle 500|ml coke zero pepsi max sugar free
Energy drink|42|0|can 250;large can 500|ml red bull monster
Spirits (vodka, gin, rum, whisky)|222|0|single 25 ml 25;double 50 ml 50|ml
Whey protein powder, typical|387|73|scoop 30;2 scoops 60|shake isolate diet
Greek yoghurt, 0% fat, typical|57|10|serving 150;pot 170|yogurt fat free fage skyr authentic
Protein bar, typical|350|32|bar 60|grenade
Ackee, canned, drained|151|2.9
Agar, dried, soaked and drained|2|0.2
Agar, dried|16|1.3
Alfalfa sprouts, raw|24|4
Almonds, flaked and ground|612|21.1
Almonds, toasted|579|21
Amaranth leaves, boiled|16|3
Amaranth leaves, raw|18|3.5
Amla|58|0.5
Anchovies, canned in oil, drained|191|25.2
Apple juice concentrate, unsweetened, commerical|223|0.5
Apple sauce (homemade)|79|0.3
Apples, cooking, baked with sugar|69|0.2
Apples, cooking, baked without sugar|47|0.2
Apples, cooking, raw, peeled|37|0.3
Apples, cooking, stewed with sugar|81|0.2
Apples, cooking, stewed without sugar|40|0.2
Apples, eating, dried|238|2
Apricots, dried, stewed with sugar|92|1.9
Apricots, dried, stewed without sugar|77|2
Apricots, dried|188|4.8
Apricots, raw, flesh and skin|31|0.9
Apricots, ready-to-eat, semi-dried|161|2.2
Apricots, stewed with sugar|72|0.7
Apricots, stewed without sugar|27|0.7
Arrowhead, boiled|91|4.2
Arrowhead, raw|107|5
Arrowroot|355|0.4
Artichoke, Jerusalem, boiled|41|1.6
Artichoke, globe, base of leaves and heart, boiled|18|2.9
Artichoke, globe, raw|18|2.8
Asparagus, grilled|25.1|3.5
Asparagus, raw|25|2.9
Asparagus, roasted in rapeseed oil|35|3.5
Asparagus, steamed|21|2.9
Aubergine, flesh and skin, boiled|14|0.7
Aubergine, flesh and skin, roasted in rapeseed oil|62|2.1
Aubergine, fried in butter|302|1.2
Aubergine, fried in corn oil|302|1.2
Aubergine, fried in rapeseed oil|302|1.2
Aubergine, raw|15|0.9
Aubergine, stuffed with lentils and vegetables|64|2
Aubergine, stuffed with rice|86|1.9
Aubergine, stuffed with vegetables, cheese topping|119|5
Avocado, Fuerte|189|2.1
Ayr, raw|75|15.9
Babaco|17|1.1
Bacha, raw|123|18.1
Bacon loin steaks, lean, grilled|158|28.9
Bacon rashers, back, 'tendersweet', grilled|213|26.4
Bacon rashers, back, dry-cured, grilled|257|28.4
Bacon rashers, back, dry-fried|295|24.2
Bacon rashers, back, fat trimmed, grilled|214|25.7
Bacon rashers, back, fat trimmed, raw|136|18.8
Bacon rashers, back, grilled crispy|313|36
Bacon rashers, back, microwaved|307|24.2
Bacon rashers, back, raw|215|16.5
Bacon rashers, back, reduced salt, grilled|282|24.1
Bacon rashers, back, smoked, grilled|293|23.4
Bacon rashers, back, sweetcure, grilled|258|23.8
Bacon rashers, middle, fried in corn oil|350|23.4
Bacon rashers, middle, grilled|307|24.8
Bacon rashers, middle, raw|241|15.2
Bacon rashers, streaky, fried in corn oil|335|23.8
Bacon rashers, streaky, raw|276|15.8
Baked beans, canned in barbecue sauce|77|5.3
Baked beans, canned in tomato sauce, with pork sausages|98|6
Baking fat and margarine (75-90% fat), hard block|688|0
Baking powder|163|5.2
Banana bread (homemade)|331|4.4
Banana split (homemade)|205|2.3
Bannocks, made with beremeal (homemade)|266|9.3
Bannocks, made with wheat flour (homemade)|292|8.5
Barbecue sauce (homemade)|300|2.7
Barbecue sauce|140|1
Barcelona nuts, Kernel only|639|10.9
Barley water, diluted|18|0.1
Barley water, undiluted|90|0.3
Barley, pearl, boiled|120|2.7
Barley, pearl, raw|360|7.9
Basil, dried, ground|251|14.4
Basil, fresh|40|3.1
Bass, sea, baked|154|23.2
Bass, sea, raw|168|20
Bay leaf, dried|313|7.6
Bean loaf, mixed beans (homemade)|148|6.6
Beanburger, aduki, fried in rapeseed oil (homemade)|190|8.1
Beanburger, butter bean, fried in rapeseed oil (homemade)|194|5.7
Beanburger, red kidney bean, fried in rapeseed oil|202|6.2
Beanburger, soya, fried in rapeseed oil|193|10.5
Beans, aduki, whole, dried, boiled|123|9.3
Beans, aduki, whole, dried, raw|272|19.9
Beans, balor, ends trimmed, raw|23|2.7
Beans, blackeye, whole, dried, boiled|116|8.8
Beans, blackeye, whole, dried, raw|311|23.5
Beans, broad, dried, raw|245|26.1
Beans, broad, whole, boiled|91|9
Beans, broad, whole, raw|59|5.7
Beans, butter, canned, re-heated, drained|77|5.9
Beans, butter, dried, boiled|105|8.1
Beans, butter, dried, raw|290|19.1
Beans, cannellini, canned, re-heated, drained|104|7.6
Beans, chick peas, Kabuli, split, dried, boiled|114|7.7
Beans, chick peas, Kabuli, split, dried, raw|325|22.7
Beans, chick peas, Kabuli, whole, dried, boiled|129|8.4
Beans, chick peas, Kabuli, whole, dried, raw|320|21.3
Beans, cluster, raw|23|2.6
Beans, edamame, frozen, boiled|142|12.2
Beans, green, boiled|26|2.1
Beans, haricot, canned, re-heated, drained|96|7.1
Beans, haricot, whole, dried, boiled|95|6.6
Beans, haricot, whole, dried, raw|286|21.4
Beans, mung, dahl, dried, boiled|92|7.8
Beans, mung, dahl, dried, raw|291|26.8
Beans, mung, whole, dried, boiled|100|8.6
Beans, mung, whole, dried, raw|279|23.9
Beans, papri, raw|40|5.4
Beans, pigeon peas, dahl, dried, boiled|118|8.7
Beans, pigeon peas, dahl, dried, raw|324|21.8
Beans, pigeon peas, whole, dried, boiled|117|8.5
Beans, pigeon peas, whole, dried, raw|317|20
Beans, pinto, dried, boiled|137|8.9
Beans, pinto, dried, raw|327|21.1
Beans, pinto, re-fried beans|107|6.2
Beans, red kidney, dried, boiled|100|8.6
Beans, red kidney, dried, raw|266|22.1
Beans, runner, boiled|16|1.1
Beans, runner, raw|22|1.6
Beans, soya, dried, boiled|141|14
Beans, soya, dried, raw|370|35.9
Beans, sword, raw|41|2.5
Beansprouts, mung, boiled|25|2.5
Beansprouts, mung, raw|31|2.9
Beansprouts, mung, stir-fried in rapeseed oil|72|1.9
Beef Stroganoff (homemade)|171|15.3
Beef Wellington (homemade)|356|16.3
Beef bourguignon (homemade)|140|13.8
Beef bourguignonne, made with lean beef (homemade)|105|14.1
Beef extract|179|40.4
Beef olives (homemade)|159|13.9
Beef steak pudding (homemade)|207|11.5
Beef, braising steak, braised, lean and fat|246|32.9
Beef, braising steak, braised, lean only|225|34.4
Beef, braising steak, raw, lean and fat|160|20.7
Beef, braising steak, raw, lean|139|21.8
Beef, braising steak, slow cooked, lean and fat|217|29
Beef, braising steak, slow cooked, lean|197|31.4
Beef, brisket, boiled, lean and fat|268|27.8
Beef, brisket, boiled, lean|225|31.4
Beef, brisket, raw, lean and fat|218|18.4
Beef, brisket, raw, lean|139|21.1
Beef, fat, average, cooked|533|15.5
Beef, fat, average, raw|558|18.9
Beef, fillet steak, fried in corn oil, lean and fat|192|28
Beef, fillet steak, fried in corn oil, lean|184|28.2
Beef, fillet steak, from steakhouse, lean and fat|184|28.5
Beef, fillet steak, from steakhouse, lean|178|28.7
Beef, fillet steak, grilled, lean and fat|200|28.7
Beef, fillet steak, raw, lean and fat|155|20.9
Beef, fillet steak, raw, lean|140|21.2
Beef, flank, pot-roasted, lean and fat|309|27.1
Beef, flank, pot-roasted, lean|253|31.8
Beef, flank, raw, lean and fat|266|19.7
Beef, flank, raw, lean|175|22.7
Beef, fore-rib/rib-roast, microwaved, lean and fat|306|30.4
Beef, fore-rib/rib-roast, microwaved, lean|243|35
Beef, fore-rib/rib-roast, raw, lean and fat|253|18.8
Beef, fore-rib/rib-roast, raw, lean|145|21.5
Beef, fore-rib/rib-roast, roasted, lean and fat|300|29.1
Beef, fore-rib/rib-roast, roasted, lean|236|33.3
Beef, lean, average, raw|129|22.5
Beef, mince patties, barbecued|264|29.6
Beef, mince, frozen, stewed|204|19.3
Beef, mince, microwaved|263|26.4
Beef, mince, stewed|139|10.9
Beef, mince, with vegetables, stewed|122|9.2
Beef, minced, stewed with onions, extra lean|113|12.1
Beef, rump steak, barbecued, lean and fat|203|29.5
Beef, rump steak, barbecued, lean|176|31.2
Beef, rump steak, fried in corn oil, lean and fat|228|28.4
Beef, rump steak, fried in corn oil, lean only|183|30.9
Beef, rump steak, from steakhouse, lean and fat|213|27.5
Beef, rump steak, from steakhouse, lean only|162|29.8
Beef, rump steak, raw, lean and fat|174|20.7
Beef, rump steak, strips, stir-fried in corn oil, lean and fat|248|29.7
Beef, rump steak, strips, stir-fried in corn oil, lean|208|32.3
Beef, silverside, pot-roasted, lean and fat|247|31
Beef, silverside, pot-roasted, lean|193|34
Beef, silverside, raw, lean and fat|215|20.4
Beef, silverside, raw, lean|134|23.8
Beef, silverside, salted, boiled, lean and fat|224|27.9
Beef, silverside, salted, boiled, lean|184|30.4
Beef, silverside, salted, raw, lean and fat|227|16.3
Beef, silverside, salted, raw, lean|140|19.2
Beef, sirloin joint, roasted, lean and fat|233|29.8
Beef, sirloin joint, roasted, lean|188|32.4
Beef, sirloin steak, fried in corn oil, lean and fat|233|26.8
Beef, sirloin steak, fried in corn oil, lean|189|28.8
Beef, sirloin steak, from steakhouse, lean and fat|215|29.6
Beef, sirloin steak, from steakhouse, lean|172|31.5
Beef, sirloin steak, grilled medium-rare, lean and fat|213|24.8
Beef, sirloin steak, grilled rare, lean and fat|216|25.1
Beef, sirloin steak, grilled rare, lean|166|26.4
Beef, sirloin steak, grilled well-done, lean and fat|257|31.8
Beef, sirloin steak, grilled well-done, lean|225|33.9
Beef, sirloin steak, raw, lean and fat|201|21.6
Beef, stewing steak, frozen, stewed, lean and fat|212|26.9
Beef, stewing steak, frozen, stewed, lean|195|29.7
Beef, stewing steak, pressure cooked, lean and fat|217|34
Beef, stewing steak, pressure cooked, lean|199|35.1
Beef, stewing steak, raw, lean and fat|146|22.1
Beef, stewing steak, stewed, lean and fat|203|29.2
Beef, stir-fried with green peppers (homemade)|145|11.8
Beef, topside, microwaved, lean and fat|228|32.1
Beef, topside, microwaved, lean|181|35
Beef, topside, raw, lean and fat|198|20.4
Beef, topside, raw, lean|116|23
Beef, topside, roasted medium-rare, lean and fat|222|29.9
Beef, topside, roasted well-done, lean and fat|244|32.8
Beef, topside, roasted well-done, lean|202|36.2
Beer, bitter, best, premium|33|0.3
Beer, bitter, strong (>5% ABV)|42|0.3
Beetroot, cooked|53|1.6
Beetroot, pickled, drained|28|1.2
Beetroot, raw|36|1.7
Bele, raw|67|15.3
Betel leaves, fresh|61|6.4
Betel nuts|339|5.2
Bhaji, aubergine and potato (homemade)|135|1.8
Bhaji, aubergine, pea, potato and cauliflower (homemade)|72|2.9
Bhaji, cabbage (homemade)|77|2.8
Bhaji, cabbage and pea, with butter ghee (homemade)|177|3.4
Bhaji, cabbage and pea, with rapeseed oil (homemade)|180|3.4
Bhaji, cabbage and potato, with butter (homemade)|98|2.7
Bhaji, cabbage and potato, with rapeseed oil (homemade)|106|2.2
Bhaji, cabbage and potato, with vegetable oil|108|2.7
Bhaji, cabbage and spinach|198|3.6
Bhaji, carrot, potato and pea, with butter (homemade)|116|2.2
Bhaji, carrot, potato and pea, with vegetable oil (homemade)|128|2.1
Bhaji, cauliflower (homemade)|211|2.9
Bhaji, cauliflower and potato (homemade)|106|3.3
Bhaji, cauliflower and vegetable (homemade)|117|3.1
Bhaji, cauliflower, potato and pea, with butter|145|3.5
Bhaji, cauliflower, potato and pea, with vegetable oil|166|3.4
Bhaji, green bean|91|2.2
Bhaji, karela, with butter ghee (homemade)|103|1.8
Bhaji, karela, with vegetable oil (homemade)|103|1.8
Bhaji, mushroom (homemade)|168|1.2
Bhaji, mustard leaves (homemade)|85|3
Bhaji, mustard leaves and spinach (homemade)|84|3.1
Bhaji, okra, Bangladeshi, with butter ghee (homemade)|97|2.4
Bhaji, okra, Bangladeshi, with vegetable oil (homemade)|97|2.4
Bhaji, okra, Islami (homemade)|201|4.6
Bhaji, pea (homemade)|363|5
Bhaji, potato and fenugreek leaves (homemade)|222|3.7
Bhaji, potato and green pepper (homemade)|134|1.5
Bhaji, potato and onion (homemade)|162|2.1
Bhaji, potato, onion and mushroom (homemade)|211|1.7
Bhaji, potato, spinach and cauliflower (homemade)|169|2.2
Bhaji, potato, with butter ghee (homemade)|161|2.2
Bhaji, potato, with vegetable oil (homemade)|161|2.2
Bhaji, spinach (homemade)|83|3.3
Bhaji, spinach and potato (homemade)|192|3.6
Bhaji, turnip (homemade)|179|1.3
Bhaji, turnip and onion (homemade)|126|1.2
Bhaji, vegetable, Punjabi, with butter|108|3.5
Bhaji, vegetable, Punjabi, with vegetable oil|120|3.5
Bhaji, vegetable, with butter (homemade)|185|1.9
Bhaji, vegetable, with rapeseed oil (homemade)|213|1.8
Bicarbonate of soda|0|0
Biscuits, cheese flavoured|494|10.5
Biscuits, cookies, chocolate chip, American style|440|5.2
Biscuits, digestive, with oats, plain|480|6.4
Biscuits, fully coated with chocolate, with cream|496|5.2
Biscuits, fully coated with chocolate, with marshmallow|413|4.5
Biscuits, fully coated with chocolate|506|6.4
Biscuits, ginger nuts|443|4.8
Biscuits, gingernut (homemade)|459|4.5
Biscuits, iced|406|4.8
Biscuits, jam filled|428|5.2
Biscuits, melting moments (homemade)|564|3.4
Biscuits, oat based, chocolate, half coated|489|6.6
Biscuits, plain (homemade)|471|6.2
Biscuits, plain, reduced fat|432|6.6
Biscuits, short or sweet, half coated in chocolate|506|6
Biscuits, short, sweet|479|5.6
Biscuits, wholemeal (homemade)|369|12.7
Black gram, chilki urad dahl, dried, split, boiled|90|8
Black gram, chilki urad dahl, split, dried, raw|287|26
Black gram, duhli urad dahl, split, dried, boiled|96|8.1
Black gram, duhli urad dahl, split, dried, raw|298|27.2
Black gram, urad gram, whole, dried, boiled|89|7.8
Black gram, urad gram, whole, dried, raw|275|24.9
Black pudding, dry-fried|297|10.3
Black pudding, raw|277|9.1
Blackberries, raw|27|1.1
Blackberries, stewed with sugar|56|0.7
Blackberries, stewed without sugar|21|0.8
Blackberry and apple, stewed with sugar|63|0.4
Blackberry and apple, stewed without sugar|28|0.5
Blackcurrant juice drink/squash, diluted|27|0
Blackcurrant juice drink/squash, undiluted|204|0.1
Blackcurrants, raw|28|0.9
Blackcurrants, stewed with sugar|58|0.7
Blackcurrants, stewed without sugar|24|0.8
Blancmange (homemade)|96|3.3
Bloater, grilled|251|23.5
Boal, raw|86|15.4
Bolognese sauce (with meat) (homemade)|161|11.8
Bombay duck|283|61.7
Bombay mix|503|18.8
Bouillabaisse (homemade)|139|11.3
Bounty bar and own brand equivalents|480|3.7
Bran, wheat|186|14.8
Brandy snaps (homemade)|489|2.8
Brawn|153|12.4
Brazil nuts, kernel only|683|14.3
Bread pudding (homemade)|289|5.9
Bread rolls, brown, crusty|255|10.3
Bread rolls, brown, soft|236|9.9
Bread rolls, malted wheat|238|10
Bread rolls, white, crusty|262|9.2
Bread sauce, made with semi-skimmed milk (homemade)|97|4
Bread sauce, made with skimmed milk (homemade)|88|4.2
Bread sauce, made with whole milk (homemade)|108|4.1
Bread, brown, average|207|7.9
Bread, brown, toasted|266|10.1
Bread, ciabatta|271|10.2
Bread, malt, fruited|295|7.8
Bread, naan, peshwari naan, takeaway and retail|251|7.6
Bread, soda, made with white flour (homemade)|261|7.6
Bread, wheatgerm|220|11.1
Bread, white, 'with added fibre', toasted|266|10.4
Bread, white, 'with added fibre'|224|8.7
Bread, white, Danish style|228|9.1
Bread, white, French stick|263|9
Bread, white, average|236|8.7
Bread, white, crusty bloomer, unsliced, fresh, large|247|9.2
Bread, white, farmhouse or split tin|241|9
Bread, white, premium|230|8.3
Bread, white, sliced, fried in rapeseed oil|498|8.1
Breadfruit, boiled|119|1.6
Breadfruit, raw|95|1.3
Breadnut seeds, dried|367|8.6
Breadsticks, plain|389|10.9
Breakfast cereal, Oat, instant, flavoured, unfortified, made up with semi-skimmed milk|98|4.4
Breakfast cereal, Ricicles, Kellogg's|377|3.8
Breakfast cereal, Shredded Wheat, honey nut, Nestle|361|9.8
Breakfast cereal, bran type cereal, fortified|267|12.4
Breakfast cereal, cornflakes, crunchy / honey nut coated, fortified|384|5.3
Breakfast cereal, cornflakes, unfortified|378|7.1
Breakfast cereal, crunchy/crispy muesli type cereal, with nuts, unfortified|450|8.4
Breakfast cereal, fruit and fibre type, fortified|348|8
Breakfast cereal, honey loops and hoops, including Honey and Nut Cheerios, fortified|349|6.6
Breakfast cereal, instant hot oat, plain, raw, fortified|352|11
Breakfast cereal, malted flake, fortified|373|11.8
Breakfast cereal, malted wheat, fortified|339|8.7
Breakfast cereal, multigrain hoops, fortified|368|7.9
Breakfast cereal, oat, instant, plain, fortified, cooked, made up with semi-skimmed milk|95|4.9
Breakfast cereal, puffed wheat, honey coated, fortified|355|4.7
Breakfast cereal, puffed wheat, unfortified|341|13.2
Breakfast cereal, shredded wheat type with fruit, unfortified|326|8.4
Breakfast cereal, wheat and multigrain, chocolate flavoured, fortified|375|6.5
Breakfast cereal, wheat biscuits, Weetabix type, unfortified|332|10.5
Bream, Sea, raw|96|17.5
Broccoli in cheese sauce, made with semi-skimmed milk (homemade)|118|7.3
Broccoli in cheese sauce, made with skimmed milk (homemade)|114|7.3
Broccoli in cheese sauce, made with whole milk (homemade)|124|7.3
Broccoli, green, raw|34|4.3
Broccoli, green, steamed|34|4.1
Broccoli, purple sprouting, boiled|19|2.1
Broccoli, purple sprouting, raw|35|3.9
Brown fruity sauce|98|1.2
Brussels sprouts, boiled|32|3.1
Brussels sprouts, raw|42|3.5
Bubble and squeak, fried in rapeseed oil (homemade)|126|1.7
Bubble and squeak, fried in sunflower oil (homemade)|128|1.7
Buckwheat, groats|364|8.1
Build up, powder, shake, assorted flavours|325|20.5
Build-up powder, soup, assorted flavours|407|14.4
Burger, beef, 62-85% beef, raw|219|15.9
Burger, beef, 98-99% beef, fried in vegetable oil|329|28.5
Burger, beef, 98-99% beef, grilled|326|26.5
Burger, beef, 98-99% beef, raw|291|17.1
Burger, beef, fried in rapeseed oil (homemade)|297|23.9
Burger, beef, grilled (homemade)|288|25
Burger, beef, with bun, fried in rapeseed oil (homemade)|291|21
Burger, beef, with bun, grilled (homemade)|283|21.9
Burger, chicken/turkey, coated, grilled|266|14.2
Butter, spreadable (75-80% fat)|715|0.4
Butter, unsalted|744|0.6
Butteroil, unsalted|896|0.6
Cabbage leaves, stuffed with lamb and rice (homemade)|100|7.1
Cabbage, Chinese, raw|12|1
Cabbage, average, boiled|17|1.1
Cabbage, average, raw|26|1.8
Cabbage, green, boiled|17|1.5
Cabbage, green, raw|27|2.4
Cabbage, red, boiled|15|0.8
Cabbage, red, cooked with apple|57|0.9
Cabbage, red, raw|21|1.1
Cabbage, white, boiled|16|0.8
Cabbage, white, raw|24|1.2
Cake bars, chocolate|430|5
Cake rusks|452|8.7
Cake, Swiss roll (homemade)|286|7.4
Cake, Swiss rolls, chocolate covered and filled|414|4.5
Cake, battenberg|354|4.4
Cake, carrot, iced|374|4.2
Cake, carrot, with topping (homemade)|346|4
Cake, cherry (homemade)|398|5
Cake, chocolate fudge|358|5.2
Cake, chocolate, not filled (homemade)|438|7.3
Cake, chocolate, with butter icing (homemade)|452|5.8
Cake, coconut (homemade)|423|6.7
Cake, fruit, rich (homemade)|349|4
Cake, fruit, rich, iced (homemade)|355|3.7
Cake, fruit, wholemeal (homemade)|366|5.8
Cake, fruit|334|4.5
Cake, lardy (homemade)|369|6.7
Cake, loaf|323|3.3
Cake, sponge (homemade)|463|6.4
Cake, sponge, fatless (homemade)|292|9.9
Cake, sponge, soft iced|368|4.8
Cake, sponge, with butter icing (homemade)|476|4.5
Cake, sponge, with dairy cream and jam, frozen|280|4.3
Cakes from 'healthy eating' ranges|257|3.3
Cakes, crispie (homemade)|460|5.5
Cakes, fancy iced, individual|381|3.3
Calamari, coated in batter, baked|288|8.5
Callaloo and cho cho (homemade)|77|1.9
Callaloo and okra (homemade)|73|1.8
Cannelloni, spinach (homemade)|140|5.2
Cannelloni, vegetable (homemade)|155|4.9
Caramel bars and sweets, chocolate covered|493|4.2
Carbonnade of Beef (homemade)|134|12.7
Carp, raw|112|17.5
Carrot juice|24|0.5
Carrots, old, microwaved|32|0.6
Carrots, young, boiled|22|0.6
Carrots, young, canned in water, re-heated, drained|20|0.5
Carrots, young, raw|30|0.7
Cashew fruit|33|0.9
Cashew nuts, kernel only, plain|573|17.7
Cassava, baked|155|0.7
Cassava, boiled|130|0.5
Cassava, frozen, raw|140|0.6
Cassava, raw|142|0.6
Cassava, steamed|142|0.6
Casserole, bean and mixed vegetable (homemade)|42|2.7
Casserole, bean and root vegetable (homemade)|48|3
Casserole, beef, made with cook-in sauce|137|15
Casserole, pork and apple (homemade)|100|11
Casserole, pork, made with cook-in sauce|154|17
Casserole, rabbit (homemade)|97|11.4
Casserole, sausage (homemade)|165|11.9
Casserole, sweet potato and green banana (homemade)|181|1.2
Casserole, vegetable (homemade)|52|2.1
Catfish, raw|96|17.6
Catfish, steamed|119|21.4
Cauliflower cheese, made with semi-skimmed milk (homemade)|97|5.3
Cauliflower cheese, made with skimmed milk (homemade)|94|5.3
Cauliflower cheese, made with whole milk (homemade)|102|5.3
Cauliflower cheese|88|4.2
Cauliflower in white sauce, made with semi-skimmed milk (homemade)|63|2.7
Cauliflower in white sauce, made with skimmed milk (homemade)|58|2.8
Cauliflower in white sauce, made with whole milk (homemade)|72|2.7
Cauliflower with onions and chilli pepper (homemade)|55|1.8
Cauliflower, raw|30|2.5
Caviare, bottled in brine, drained|92|10.9
Celeriac, boiled|15|0.9
Celeriac, raw|18|1.2
Celery, boiled|5.1|0.3
Celery, raw|9|0.5
Chapatis, made without fat|202|7.3
Chard, Swiss, boiled|20|1.9
Chard, Swiss, raw|19|1.8
Cheese and onion rolls, pastry|327|8.2
Cheese pudding (homemade)|170|10.6
Cheese sauce, made with semi-skimmed milk (homemade)|182|8.2
Cheese sauce, made with skimmed milk (homemade)|172|8.2
Cheese sauce, made with whole milk (homemade)|197|8.2
Cheese sauce, packet mix, made up with semi-skimmed milk (homemade)|106|5.8
Cheese sauce, packet mix, made up with skimmed milk (homemade)|79|5.6
Cheese sauce, packet mix, made up with whole milk (homemade)|108|5.5
Cheese spread, plain, reduced fat|154|15
Cheese spread, plain|237|11.3
Cheese straws/twists|510|14.1
Cheese, Brie, rind only|304|16.5
Cheese, Brie, with outer rind removed|343|20.3
Cheese, Caerphilly|375|23.2
Cheese, Camembert|290|21.5
Cheese, Cheddar type, '30% less fat'|314|27.9
Cheese, Danish blue|342|20.5
Cheese, Derby|402|24.2
Cheese, Dolcelatte, rind removed|394|18
Cheese, Double Gloucester|413|24.4
Cheese, Edam|341|26.7
Cheese, Emmental|399|30.2
Cheese, Gouda|377|25.3
Cheese, Gruyere|409|27.2
Cheese, Lancashire|382|24.1
Cheese, Mascarpone|435|4.6
Cheese, Paneer|328|26
Cheese, Port Salut, St Paulin type|333|25.5
Cheese, Red Leicester|403|25
Cheese, Red Windsor|401|24.4
Cheese, Ricotta|144|9.4
Cheese, Roquefort|375|19.7
Cheese, Sage Derby|402|24.2
Cheese, Stilton, blue|410|23.7
Cheese, Stilton, white|362|19.9
Cheese, Wensleydale|381|23.7
Cheese, White Cheshire|380|23.4
Cheese, goats milk, full fat, soft, white rind|320|21.1
Cheese, hard, average|411|24.9
Cheese, processed, slices, reduced fat|190|16.7
Cheese, processed, smoked|303|20.5
Cheese, spreadable, medium fat, soft, white|153|9.8
Cheese, white, average|381|23.7
Cheesecake (homemade)|325|6.2
Cheesecake, fruit, frozen|294|4
Chelsea buns (homemade)|361|7.8
Cherries, West Indian|24|0.4
Cherries, flesh and skin, raw|63.1|1.2
Cherries, glace|294|0.4
Cherries, stewed with sugar|82|0.7
Cherries, stewed without sugar|42|0.8
Chervil, dried|237|23.2
Chestnuts, dried|319|3.7
Chestnuts, kernel only, raw|170|2
Chevda/chevra/chewra (homemade)|487|18.6
Chicken chasseur (homemade)|78|13.5
Chicken fricassee (homemade)|115|10
Chicken fricassee, reduced fat (homemade)|101|10.2
Chicken in white sauce, made with semi-skimmed milk|156|17
Chicken in white sauce, made with whole milk|168|17
Chicken portions, battered, deep fried, takeaway|233|24.8
Chicken satay, takeaway|191|21.7
Chicken soup, cream of, canned, condensed, as served|43|1.3
Chicken, breast, casseroled, meat and skin|184|26.9
Chicken, breast, casseroled, meat only|160|28.4
Chicken, breast, grilled with skin, meat only|147|29.8
Chicken, breast, grilled, meat and skin|173|28.9
Chicken, breast, strips, stir-fried in corn oil|161|29.7
Chicken, corn-fed, raw, dark meat only|143|19.5
Chicken, corn-fed, raw, light meat only|118|23
Chicken, corn-fed, raw, meat only|129|21.4
Chicken, corn-fed, roasted, dark meat only|185|24
Chicken, corn-fed, roasted, light meat only|141|25.8
Chicken, corn-fed, roasted, meat only|164|24.9
Chicken, drumsticks, casseroled, meat and skin|217|22.3
Chicken, drumsticks, casseroled, meat only|185|24.3
Chicken, drumsticks, roasted, meat only|152|26.6
Chicken, leg quarter, casseroled, meat and skin|217|22.9
Chicken, leg quarter, casseroled, meat only|176|25
Chicken, leg quarter, raw, meat and skin|193|18.3
Chicken, leg quarter, roasted, meat and skin|236|20.9
Chicken, light meat, roasted|153|30.2
Chicken, meat, average, raw|108|22.3
Chicken, portions, not coated, deep-fried, meat and skin|259|26.9
Chicken, skin, casseroled|407|13.4
Chicken, skin, raw|474|9.7
Chicken, skin, roasted/grilled, dry|501|21.5
Chicken, skin, roasted/grilled, moist|452|17
Chicken, stir-fried with mushrooms and cashew nuts (homemade)|160|18.4
Chicken, stir-fried with peppers in black bean sauce (homemade)|124|19
Chicken, thighs, casseroled, meat and skin|233|21.5
Chicken, thighs, casseroled, meat only, diced|180|25.6
Chicken, whole, corn-fed, raw, meat and skin|218|18.8
Chicken, whole, corn-fed, roasted, meat and skin|215|24
Chicken, whole, raw, meat and skin|201|19.1
Chicken, wing quarter, casseroled, meat and skin|210|24.4
Chicken, wing quarter, casseroled, meat only|164|26.9
Chicken, wing quarter, raw, meat and skin|193|20.3
Chicken, wing quarter, roasted, meat and skin|226|24.8
Chicken/turkey pasties/slices, puff pastry|289|8.1
Chicory, pale variety, boiled|7|0.6
Chicory, pale variety, raw|11|0.5
Chilli, Quorn (homemade)|83|5.3
Chilli, bean and lentil (homemade)|92|5.3
Chilli, vegetable (homemade)|49|2.5
Chital, raw|90|18.1
Chives, fresh|27|3.3
Cho cho fritters, fried in rapeseed oil (homemade)|192|4.7
Cho cho, boiled|14|0.5
Cho cho, raw|17|0.7
Chocolate covered bar with caramel and cereal|501|5.2
Chocolate nut spread|549|6.2
Chocolate nut sundae|271|2.6
Chocolate, dark, with crème or mint fondant centres|431|3.7
Chocolate, fancy and filled|447|4.9
Chocolate, white|529|8
Choux buns (homemade)|395|5.3
Chow mein, chicken, takeaway|147|8.5
Chow mein, pork and chicken (homemade)|72|9.2
Chutney, apple (homemade)|190|0.8
Chutney, mango, sweet|189|0.7
Chutney, tomato (homemade)|166|1
Chutney, tomato|128|1.2
Cider, dry|36|0
Cider, low alcohol|17|0
Cider, strong|68|0
Cider, sweet|42|0
Citrus fruit, soft/easy peelers|41|0.7
Cockles, boiled|53|12
Coco fritters, fried in rapeseed oil (homemade)|322|4.7
Cocoa butter|896|0
Cocoa powder, made up with semi-skimmed milk|58|3.7
Cocoa powder, made up with skimmed milk|46|3.7
Cocoa powder, made up with whole milk|74|3.6
Cocoa powder|312|18.5
Coconut ice (homemade)|369|1.8
Coconut milk, reduced fat|79|0.7
Coconut milk|169|1.1
Coconut milk|22|0.3
Coconut, desiccated|604|5.6
Coconut, fresh|351|3.2
Cod, dried, salted, boiled|138|32.5
Cod, grilled|106|24.6
Cod, in batter, baked|229|12.3
Cod, in batter, fried in dripping, takeaway|240|16.8
Cod, in batter, fried in rapeseed oil|285|12.6
Cod, in batter, fried, takeaway|240|16.8
Cod, in breadcrumbs, baked|204|13.7
Cod, microwaved|98|23.5
Cod, poached in milk, butter and salt added|94|20.9
Cod, salted and smoked, raw|79|18.3
Cod, steamed|98|22.8
Coffee and chicory essence, with water|9|0.1
Coffee, Irish|125|0.4
Coffee, infusion, average, with single cream|14|0.4
Coffee, infusion, average, with whole milk|7|0.5
Coffee, infusion, strong|2|0.2
Coffee, infusion, weak|2|0.2
Coffee, instant, made up with water and semi-skimmed milk|7|0.6
Coffee, instant, made up with water and whole milk|8|0.5
Coffee, powder, instant|75|14.6
Coffeemate, whitener powder|534|2.1
Cole leaves, dried, boiled|19|1.7
Coleslaw, with reduced calorie dressing|110|0.9
Coley, baked|111|24.4
Coley, grilled|105|27.2
Coley, poached|114|25
Coley, raw|82|18
Coley, steamed|105|23
Complan powder, original and sweet|438|15.6
Complan powder, savoury, made up with water|97|3.6
Complan powder, savoury|439|16.1
Complan powder, sweet, made up with semi-skimmed milk|132|6.1
Complan powder, sweet, made up with skimmed milk|122|6.1
Complan powder, sweet, made up with water|98|3.5
Complan powder, sweet, made up with whole milk|145|6.1
Coo-coo (homemade)|99|2.4
Cooking fat, compound, not polyunsaturated|900|0
Coq au vin (homemade)|188|11
Coriander leaves, dried|279|21.8
Coriander leaves, fresh|18|2.1
Corn fritters, fried in rapeseed oil (homemade)|287|5.8
Corn pudding (homemade)|78|4.7
Corn snacks|526|6
Corned beef hash (homemade)|141|10.5
Cornetto type ice cream cone|292|3.5
Cornish pasty (homemade)|287|6.7
Cornmeal, sifted|368|9.4
Coronation chicken (homemade)|362|16.6
Coronation chicken, reduced fat (homemade)|216|16.6
Courgette, boiled|15|1.3
Courgette, dried|280|23.3
Courgette, fried in butter|63|2.6
Courgette, fried in corn oil|63|2.6
Courgette, fried in rapeseed oil|63|2.6
Courgette, raw|16|1.3
Courgette, roasted in rapeseed oil|39|2
Courgettes with eggs (homemade)|112|3.9
Couscous, plain, raw|364|12
Crab, brown meat, purchased cooked|145|18.8
Crab, canned in brine, drained|77|18.1
Crab, purchased cooked|115|19.7
Crab, white meat, purchased cooked|85|20.5
Crackers, wholemeal (homemade)|421|9.8
Cranberries|15|0.4
Cranberry fruit juice drink|45|0
Crayfish, raw|67|14.9
Cream crackers|445|8.9
Cream of tartar|239|0
Cream substitute, double|345|2.6
Cream substitute, single|158|3.1
Cream, dairy, UHT, canned spray, 85% cream|252|1.9
Cream, dairy, UHT, half fat, canned spray|196|2.8
Cream, dairy, extra thick (24% fat)|236|2.9
Cream, fresh, clotted|586|1.6
Cream, fresh, double, including Jersey cream|496|1.6
Cream, fresh, single|193|3.3
Cream, fresh, whipping|381|2
Cream, half, fresh|148|3
Creme caramel|104|3
Creme egg|425|4
Creme fraiche, full fat|378|2.2
Creme fraiche, half fat|162|2.7
Crispbread, rye|284|8.6
Crumble, apple (homemade)|201|1.7
Crumble, fruit (homemade)|195|2
Crumble, fruit, wholemeal (homemade)|198|2.5
Crumble, fruit|219|2.4
Crumble, vegetable, with tinned tomatoes (homemade)|174|3.1
Crumble, vegetable, with tinned tomatoes, wholemeal (homemade)|170|3.6
Crumble, vegetable, with white sauce (homemade)|165|4.9
Crumble, vegetable, with white sauce, wholemeal (homemade)|171|5.4
Crumble, with pie filling (homemade)|207|1.9
Crème caramel (homemade)|157|5.1
Curly kale, boiled|26|2.7
Curly kale, raw|33|3.4
Currant buns, toasted|311|8.9
Currant buns|280|8
Currants|267|2.3
Curry leaves, fresh|97|7.9
Curry paste|253|4.7
Curry powder, mixed flavours|316|13
Curry powder|233|9.5
Curry, Bombay potato (homemade)|118|1.8
Curry, Prawn bhuna, takeaway|120|8.6
Curry, Prawn madras, takeaway|115|7.8
Curry, Thai, stir-fry vegetable, takeaway and restaurant|101|3.8
Curry, almond (homemade)|328|5.7
Curry, beef (homemade)|209|17.7
Curry, beef and spinach (homemade)|94|11.4
Curry, beef, reduced fat (homemade)|139|18.8
Curry, bhindi subji (homemade)|71|2.9
Curry, black gram, whole and red kidney bean (homemade)|94|4.5
Curry, black gram, whole, Bengali (homemade)|76|4.4
Curry, black gram, whole, Gujerati (homemade)|154|8.4
Curry, black-eye bean (homemade)|139|8.1
Curry, black-eye bean, Punjabi (homemade)|111|6
Curry, cabbage, masala (homemade)|83|1.7
Curry, cauliflower and potato (homemade)|60|2.6
Curry, chick pea dahl and spinach, with butter (homemade)|182|6.4
Curry, chick pea dahl and spinach, with vegetable oil (homemade)|201|6.3
Curry, chick pea dhal (homemade)|152|7.9
Curry, chick pea, UK type (homemade)|109|5.9
Curry, chick pea, whole and potato (homemade)|119|5.9
Curry, chick pea, whole and tomato, Gujerati, with butter ghee (homemade)|237|7.7
Curry, chick pea, whole and tomato, Gujerati, with vegetable oil (homemade)|238|7.7
Curry, chick pea, whole and tomato, Punjabi, with butter (homemade)|107|5.6
Curry, chick pea, whole and tomato, Punjabi, with vegetable oil (homemade)|112|5.6
Curry, chick pea, whole, Gujerati type (homemade)|183|9.7
Curry, chicken balti|105|10.5
Curry, chicken korma (homemade)|127|14.6
Curry, chicken vindaloo (homemade)|192|18.5
Curry, chicken vindaloo, reduced fat (homemade)|121|19.6
Curry, chicken, made with cook-in sauce|144|18.6
Curry, courgette and potato (homemade)|96|1.8
Curry, dudhi, kofta (homemade)|111|2.6
Curry, egg and potato (homemade)|138|7.5
Curry, egg, in sweet sauce, UK type (homemade)|112|6.3
Curry, egg, with butter (homemade)|135|5.4
Curry, egg, with rapeseed oil (homemade)|149|5.3
Curry, fish (homemade)|139|11.3
Curry, fish and vegetable, Bangladeshi (homemade)|118|9.1
Curry, fish, Bangladeshi (homemade)|125|12.4
Curry, green bean, masala (homemade)|130|1.7
Curry, haddock, Bengali (homemade)|263|11.4
Curry, herring, Bengali (homemade)|327|11.4
Curry, karela (homemade)|111|1.6
Curry, lamb biryani (homemade)|195|7.1
Curry, lamb biryani, reduced fat (homemade)|150|7.4
Curry, lamb rogan josh (homemade)|149|14.4
Curry, lamb vindaloo (homemade)|199|19.8
Curry, lamb, made with cook-in sauce|242|15.5
Curry, lentil, red/masoor dahl and mung bean dahl (homemade)|116|4.8
Curry, lentil, red/masoor dahl and tomato, Punjabi (homemade)|93|3.2
Curry, lentil, red/masoor dahl and tomato, with butter (homemade)|104|4.3
Curry, lentil, red/masoor dahl and tomato, with vegetable oil (homemade)|113|4.3
Curry, lentil, red/masoor dahl and vegetable, UK type (homemade)|112|5.7
Curry, lentil, red/masoor dahl, Punjabi (homemade)|141|7.2
Curry, lentil, red/masoor dahl, mung bean dahl and tomato (homemade)|92|4.4
Curry, lentil, red/masoor dahl, with butter (homemade)|161|7.6
Curry, lentil, red/masoor dahl, with vegetable oil (homemade)|173|7.6
Curry, lentil, whole/masoor, Gujerati (homemade)|137|6.5
Curry, lentil, whole/masoor, Punjabi (homemade)|148|5.7
Curry, mung bean dahl and spinach (homemade)|102|7.8
Curry, mung bean dahl and tomato (homemade)|95|5.6
Curry, mung bean dahl, Bengali (homemade)|74|4.2
Curry, mung bean, whole and turnip leaves (homemade)|169|4.4
Curry, mung bean, whole, Gujerati (homemade)|126|6
Curry, mung bean, whole, Punjabi (homemade)|74|4.2
Curry, pea and potato (homemade)|147|2.5
Curry, pigeon pea dahl and tomato (homemade)|56|2.3
Curry, pigeon pea dahl with tomatoes and peanuts (homemade)|121|6.9
Curry, pigeon pea dahl, with butter (homemade)|108|4.6
Curry, pigeon pea dahl, with vegetable oil (homemade)|116|4.6
Curry, potato and pea (homemade)|92|2.7
Curry, potato, Gujerati (homemade)|94|1.5
Curry, potato, Punjabi (homemade)|94|1.8
Curry, prawn and mushroom (homemade)|164|5.7
Curry, prawn, takeaway|118|8.2
Curry, red kidney and mung bean, whole (homemade)|153|3.9
Curry, red kidney bean, Gujerati (homemade)|107|4
Curry, red kidney bean, Punjabi (homemade)|106|4.7
Curry, spinach and potato, masala (homemade)|110|2.2
Curry, tinda gourd and potato (homemade)|74|1.6
Curry, vegetable, Islami (homemade)|81|2.2
Curry, vegetable, Pakistani (homemade)|64|2.3
Curry, vegetable, West Indian (homemade)|60|2.4
Curry, vegetable, frozen mixed vegetables (homemade)|90|2.5
Curry, vegetable, in sweet sauce, UK type (homemade)|51|1.3
Curry, vegetable, ready meal, without rice, cooked|94|2.1
Curry, vegetable, with rice|125|3
Curry, vegetable, with yogurt, UK type (homemade)|64|2.2
Custard apple/Bullock's heart|70|1.5
Custard powder|354|0.6
Custard, confectioners'|153|6.6
Custard, egg|95|5.9
Custard, made up with semi-skimmed milk|95|4
Custard, made up with skimmed milk|81|4
Custard, made up with whole milk|114|4
Custard, ready to eat, canned and tetra-pak|98|2.7
Cuttlefish, raw|71|16.1
Dab, raw|74|15.7
Dal Dhokari (homemade)|123|5.6
Damsons, flesh and skin, raw|38|0.5
Damsons, stewed with sugar|74|0.4
Damsons, stewed without sugar|34|0.5
Dates, raw, flesh and skin|124|1.5
Desserts, dairy, chocolate|214|4.3
Devilled kidneys (homemade)|129|13.7
Dill, dried|253|19.9
Dill, fresh|25|3.7
Dips, sour-cream based, assorted flavours|360|2.9
Dips, sour-cream based, reduced fat|180|3.9
Dosa, filling, vegetable (homemade)|97|1.8
Dover sole, raw|89|18.1
Dressing, French (homemade)|680|0.1
Dressing, French, fat free|33|0.1
Dressing, French|335|0.3
Dressing, blue cheese|368|2
Dressing, oil and lemon (homemade)|652|0.1
Dressing, thousand island|210|0.7
Dressing, yogurt (homemade)|72|5.3
Dried mixed fruit|268|2.3
Drinking chocolate powder, made up with skimmed milk|62|3.7
Drinking chocolate powder, made up with whole milk|89|3.6
Drinking chocolate, powder, reduced fat|354|6.4
Drinking chocolate, powder|377|6.4
Dripping, beef|891|0
Drumstick leaves, boiled|70|6.6
Drumstick leaves, raw|72|7.4
Drumstick pods, boiled|36|2.1
Drumstick pods, raw|37|2.1
Duck a l'orange, excluding fat and skin (homemade)|122|11.2
Duck a l'orange, including fat and skin (homemade)|236|9.8
Duck with pineapple (homemade)|313|13.8
Duck, crispy, chinese style, meat and skin|331|27.9
Duck, meat only, raw|137|19.7
Duck, raw, meat, fat and skin|388|13.1
Duck, roasted, meat only|195|25.3
Duck, roasted, meat, fat and skin|423|20
Dumplings (homemade)|211|2.7
Durian|136|2.4
Eccles cakes|365|4.4
Eel, conger, grilled|137|21.7
Eel, conger, raw|114|18.1
Eel, yellow, raw|168|16.6
Egg fu yung|229|10.2
Egg nog (homemade)|98|4
Eggs, chicken, white, dried|327|81.7
Eggs, chicken, white, raw|43|10.8
Eggs, chicken, whole, dried|507|48.6
Eggs, chicken, whole, fried, without fat|167|16
Eggs, chicken, yolk, boiled|360|16.7
Eggs, chicken, yolk, raw|347|16.4
Eggs, duck, boiled and salted|198|14.6
Eggs, duck, whole, raw|163|14.3
Eggs, quail, whole, raw|151|12.9
Eggs, turkey, whole, raw|165|13.7
Elderberries, whole fruit|35|0.7
Enchiladas, beef (homemade)|153|9.6
Endive, raw|13|1.8
Fajita, chicken, meat only, takeaway and restaurant|125|16.8
Falafel, fried in rapeseed oil (homemade)|183|6.4
Fat spread, low fat (26-39%), not polyunsaturated, with olive oil|353|0.1
Fat spread, low fat (26-39%), polyunsaturated|339|0
Fat spread, reduced fat (41-62%), not polyunsaturated, with olive oil|537|0.2
Fat spread, reduced fat (41-62%), polyunsaturated|533|0
Fat spread, reduced fat (62-75%), not polyunsaturated|660|0.3
Fat spread, reduced fat (62-75%), polyunsaturated|620|0.4
Feijoa|47|0.9
Fennel, Florence, boiled|11|0.9
Fennel, Florence, raw|12|0.9
Fenugreek leaves, raw|35|4.6
Fig Rolls|363|4.2
Figs, dried, stewed with sugar|143|1.9
Figs, dried, stewed without sugar|126|2
Figs, ready-to-eat, semi-dried|186|3.1
Figs, whole fruit, dried|227|3.6
Figs, whole green fruit, raw|43|1.3
Fish balls, steamed|74|11.8
Fish fingers, cod, fried in rapeseed oil|240|13
Fish fingers, cod, fried in sunflower oil|240|13
Fish fingers, pollock, grilled|213|13.9
Fish fingers, salmon, grilled/baked|247|17.2
Fish paste|170|15.3
Fishcakes, cod (homemade)|235|11.3
Fishcakes, salmon (homemade)|287|11.4
Fishcakes, salmon, coated in breadcrumbs, baked|245|11.4
Fishcakes, white fish, coated in breadcrumbs, baked|206|9.3
Flan case, pastry (homemade)|527|7
Flan case, sponge (homemade)|293|9.6
Flan, cheese and mushroom (homemade)|282|10.8
Flan, cheese and mushroom, wholemeal (homemade)|272|11.3
Flan, cheese, onion and potato (homemade)|355|13
Flan, cheese, onion and potato, wholemeal (homemade)|345|13.6
Flan, lentil and tomato (homemade)|169|7.4
Flan, lentil and tomato, wholemeal (homemade)|165|7.7
Flan, pastry, with fruit (homemade)|105|1.2
Flan, spinach (homemade)|211|8.6
Flan, spinach, wholemeal (homemade)|206|9
Flan, sponge, with fruit (homemade)|101|2.3
Flan, vegetable (homemade)|229|5.3
Flan, vegetable, wholemeal (homemade)|191|5.4
Flapjacks (homemade)|464|4.4
Flapjacks, chocolate covered|441|5.3
Flounder, raw|82|16.4
Flounder, steamed|101|20.3
Flour, chapati, brown|332|10.3
Flour, chapati, white|345|9.7
Flour, corn|354|0.6
Flour, gari (cassava flour)|361|0.7
Flour, gram|353|22.7
Flour, millet, foxtail|354|5.8
Flour, rice|366|6.4
Flour, rye|319|7.3
Flour, soya|409|34.3
Flour, wheat, bread/strong, white|353|11.3
Flour, wheat, brown, bread/strong|341|13.4
Flour, wheat, brown|339|12.2
Flour, wheat, white, plain, soft|352|9.1
Flour, wheat, white, self raising|348|8.9
Flour, wheat, wholemeal, bread/strong|327|14.2
Flour, wheat, wholemeal, self raising|359|10.8
Flour, wheat, wholemeal|327|11.6
Flying fish, raw|86|21
Frankfurter with bun, ketchup, fried onions and mustard|194|6.8
Frankfurter with bun|264|10.7
Frankfurter|287|13.6
Fromage frais, fruit, children's, fortified|99|5.8
Fromage frais, virtually fat free, fruit|50|6.8
Fruit cocktail, canned in juice, whole contents|45|0.4
Fruit cocktail, canned in syrup, whole contents|57|0.4
Fruit fool (homemade)|163|1
Fruit gums/jellies|324|6.5
Fruit juice drink, carbonated, no added sugar, ready to drink|2|0
Fruit juice drink, carbonated, ready to drink|27|0
Fruit juice drink, no added sugar, ready to drink|4|0.2
Fruit juice drink/squash, diluted|7|0
Fruit juice drink/squash, no sugar added, diluted|1|0
Fruit juice drink/squash, no sugar added, undiluted|6|0.1
Fruit juice drink/squash, ready to drink|37|0.1
Fruit juice drink/squash, undiluted|34|0.1
Fruit juice, mixed|40|0.4
Fruit salad (homemade)|59|0.7
Fu-fu, sweet potato (homemade)|109|1.6
Fu-fu, yam (homemade)|155|2.1
Fudge (homemade)|435|3.4
Gajjeralla|272|3.6
Garam masala|379|15.6
Garlic mushrooms, not coated (homemade)|134|1.2
Garlic powder|246|18.7
Garlic, raw|98|7.9
Gateau, chocolate based, frozen|295|3.5
Gateau, fruit, frozen|248|3.2
Gelatine|338|84.4
Ghee made from vegetable oil|900|0.1
Ghee, butter|878|0.1
Gherkins, pickled, drained|14|0.9
Gherkins, raw|12|1
Ginger, fresh|44|1.8
Ginger, ground|284|7.4
Gingerbread (homemade)|371|5.6
Glucose liquid, BP|318|0
Goose, meat, raw, fat and skin|361|16.5
Goose, meat, roasted, fat and skin|301|27.5
Gooseberries, cooking, raw|19|1.1
Gooseberries, cooking, stewed with sugar|54|0.7
Gooseberries, cooking, stewed without sugar|16|0.9
Gooseberries, dessert, raw|40|0.7
Goulash (homemade)|79|6.9
Gourd, ash, raw|12|0.5
Gourd, bottle, raw|13|0.4
Gourd, kantola, raw|28|1.9
Gourd, karela, raw|11|1.6
Gourd, ridge, raw|17|0.8
Gourd, snake, raw|21|0.5
Gourd, tinda, raw|21|1.4
Grape juice, unsweetened|62|0.3
Grapefruit juice, unsweetened|33|0.4
Grapefruit, canned in juice, whole contents|30|0.6
Grapefruit, raw|34.1|0.9
Grapes, green|62|0.7
Grapes, red|67|0.6
Gravy instant granules|407|4.4
Green beans, dried|246|21.6
Greengages, raw|41|0.8
Greengages, stewed with sugar|81|0.7
Greengages, stones, removed, stewed without sugar|36|0.7
Grenadillas, flesh and seeds|42|2.8
Grouse, meat only, roasted|128|27.6
Guacamole (homemade)|128|1.4
Guava, raw|26|0.8
Gulab jamen/jambu (homemade)|273|6.5
Gulab jamen/jambu|306|7.2
Haddock, coated in crumbs, frozen, fried in blended oil|196|14.7
Haddock, coated in crumbs, frozen, raw|141|13.8
Haddock, fillets, in flour, fried in dripping|138|21.1
Haddock, fillets, in flour, fried in sunflower oil|138|21.1
Haddock, in batter, fried in blended oil|232|17.1
Haddock, in batter, fried in dripping|232|17.1
Haddock, in batter, fried in retail blend oil|232|17.1
Haddock, in batter, fried in sunflower oil|232|17.1
Haddock, poached|96|22.8
Haddock, raw|75|17.8
Haddock, smoked, poached|92|21.8
Haddock, smoked, raw|83|19.7
Haddock, smoked, steamed|95|22.5
Haddock, steamed|93|21.8
Haggis, boiled|310|10.7
Hake, grilled|113|22.2
Hake, raw|92|18
Halibut, grilled|121|25.3
Halibut, poached|154|24.7
Halibut, raw|103|21.5
Halva, carrot (homemade)|354|4.8
Halva, semolina (homemade)|342|2.2
Ham, gammon joint, boiled|204|23.3
Ham, gammon joint, raw|138|17.5
Ham, gammon rashers, grilled|199|27.5
Hare, meat only, stewed|192|29.9
Hazelnuts, kernel only|650|14.1
Heart, lamb, raw|129|17.1
Heart, lamb, roasted|226|25.3
Heart, ox, raw|104|18.2
Heart, ox, stewed|157|27.8
Heart, pig, raw|97|17.1
Heart, pig, stewed|162|25.1
Herring, grilled|181|20.1
Herring, pickled|209|16.7
Herring, raw|190|17.8
High juice drink, diluted|32|0.1
High juice drink, no added sugar, undiluted|18|0.3
High juice drink, undiluted|161|0.3
Hilsa, raw|262|21.8
Hoki, grilled|121|24.1
Hoki, raw|85|16.9
Hollandaise sauce (homemade)|717|5.1
Honey and comb|281|0.6
Horlicks powder, made up with semi-skimmed milk|83|4.1
Horlicks powder, made up with skimmed milk|72|4.1
Horlicks powder, made up with whole milk|98|4.1
Horlicks, powder|379|9.4
Horseradish sauce|153|2.5
Horseradish, raw|62|4.5
Hot cross buns (homemade)|312|7.3
Ice cream bars/choc ices, chocolate coated, luxury|336|3.9
Ice cream bars/choc ices, non-dairy, with chocolate flavoured coating|295|3.2
Ice cream desserts, frozen|251|3.5
Ice cream sauce, topping, strawberry and chocolate flavours|276|0.4
Ice cream with cone, non-dairy, vanilla|200|2.9
Ice cream with wafers, non-dairy, vanilla|199|2.9
Ice cream, dairy, luxury, with chocolate/caramel|262|4.2
Ice cream, non dairy, vanilla, soft scoop|192|2.6
Ice cream, virtually fat free alternative|102|4.4
Iced buns|322|6
Icing, Royal (homemade)|354|1.1
Icing, butter (homemade)|507|0.2
Icing, fondant (homemade)|343|1.3
Icing, glace (homemade)|333|0
Instant dessert powder, made up with skimmed milk|96|3.3
Instant dessert powder, made up with whole milk|121|3.2
Instant drinks powder, chocolate, low calorie|359|16
Instant drinks powder, malted, unfortified|388|5.7
Jackfish, raw|108|21.7
Jackfruit, raw|88|1.3
Jaffa cakes|354|4.4
Jam tarts|353|3.2
Jam, reduced sugar|123|0.5
Jam, stone fruit|261|0.4
Jambu fruit|55|0.7
Jellabi (homemade)|369|4.2
Jelly, made with skimmed milk|73|2.6
Jelly, made with water|61|1.2
Jelly, sugar free, made with water|6|1.6
John Dory, raw|89|19
Jujube|87|1.5
Kalabasu, raw|68|14.7
Katla, raw|100|19.5
Kebabs, pork and pineapple (homemade)|170|14.4
Kedgeree (homemade)|167|15.9
Khadhi|63|3.4
Khatiyu|192|8.5
Kheema, beef (homemade)|160|11.7
Kheema, lamb (homemade)|178|11
Kheema, lamb, reduced fat (homemade)|142|11.4
Khichadi, with butter ghee|169|4.8
Khichadi, with vegetable oil|169|4.8
Kidney, lamb, fried in corn oil|188|23.7
Kidney, lamb, raw|91|17
Kidney, ox, raw|88|17.2
Kidney, ox, stewed|138|24.5
Kidney, pig, fried|202|29.2
Kidney, pig, raw|86|15.5
Kidney, pig, stewed|153|24.4
Kippers, boil in the bag, with butter, cooked|193|18.6
Kippers, grilled|245|21.7
Knickerbocker glory (homemade)|128|2.4
Kofta, beef (homemade)|290|25.3
Kofta, lamb, coated with breadcrumbs (homemade)|277|23.8
Kohl rabi, boiled|18|1.2
Kohl rabi, raw|23|1.6
Kulfi (homemade)|457|5.7
Kumquats, whole fruit, raw|43|0.9
Lager, alcohol-free|7|0.4
Lager, extra strong|60|0.3
Lager, low alcohol|16|0.3
Lager, premium|29|0.3
Lamb stir-fried with vegetables (homemade)|244|16.4
Lamb's heart casserole (homemade)|161|11.8
Lamb, New Zealand, leg, whole, chilled, roasted, lean and fat|230|28
Lamb, New Zealand, leg, whole, chilled, roasted, lean|207|28.8
Lamb, New Zealand, leg, whole, frozen, roasted, lean and fat|243|29
Lamb, New Zealand, leg, whole, frozen, roasted, lean|206|30.6
Lamb, New Zealand, loin chops, frozen, grilled, lean and fat|364|26.9
Lamb, New Zealand, loin chops, frozen, grilled, lean|249|31.4
Lamb, New Zealand, mince, frozen, stewed|243|20.9
Lamb, New Zealand, shoulder, whole, frozen, roasted, lean and fat|350|24.6
Lamb, New Zealand, shoulder, whole, frozen, roasted, lean|251|27.6
Lamb, average, raw, lean and fat|187|19
Lamb, best end neck cutlets, barbecued, lean and fat|342|24.3
Lamb, best end neck cutlets, barbecued, lean|236|27.7
Lamb, best end neck cutlets, grilled, lean and fat|367|24.5
Lamb, best end neck cutlets, grilled, lean|238|28.5
Lamb, best end neck cutlets, raw, lean and fat|316|16.3
Lamb, breast, raw, lean and fat|287|16.2
Lamb, breast, raw, lean|179|19.6
Lamb, breast, roasted, lean and fat|359|22.4
Lamb, breast, roasted, lean|273|26.7
Lamb, chump chops, fried, lean and fat|308|24.7
Lamb, chump chops, fried, lean|213|28.1
Lamb, chump chops, raw, lean and fat|242|18.3
Lamb, chump steaks, fried, lean and fat|283|24.8
Lamb, chump steaks, raw, lean and fat|222|18.6
Lamb, fat, average, cooked|568|15.4
Lamb, fat, average, raw|518|13.3
Lamb, fat, raw, average, extra trimmed|721|6.5
Lamb, lean only, raw, average, extra trimmed|148|20
Lamb, lean only, raw, average|153|20.2
Lamb, leg chops, grilled, lean and fat|221|28.3
Lamb, leg joint, roasted, lean and fat|236|29.7
Lamb, leg joint, roasted, lean|210|30.8
Lamb, leg steaks, grilled, lean and fat|231|28
Lamb, leg, half fillet, braised, lean and fat|256|25.6
Lamb, leg, half fillet, braised, lean|204|27.3
Lamb, leg, half knuckle, pot-roasted, lean and fat|237|28.1
Lamb, leg, half knuckle, pot-roasted, lean|201|29.4
Lamb, leg, whole, roasted well done, lean and fat|242|29.8
Lamb, leg, whole, roasted well done, lean|208|31.3
Lamb, leg, whole, roasted, lean and fat|240|28.1
Lamb, leg, whole, roasted, lean only|203|29.7
Lamb, loin chops, grilled, lean and fat|305|26.5
Lamb, loin chops, microwaved, lean and fat|352|27.5
Lamb, loin chops, microwaved, lean|242|32.4
Lamb, loin chops, raw, lean and fat|277|17.6
Lamb, loin chops, roasted, lean and fat|359|29.1
Lamb, loin chops, roasted, lean|257|34.4
Lamb, loin joint, raw, lean and fat|307|16.9
Lamb, loin joint, roasted, lean and fat|303|25.3
Lamb, loin joint, roasted, lean|209|28.2
Lamb, mince, stewed with onions|129|10.6
Lamb, neck fillet, raw, lean and fat|232|18.4
Lamb, neck fillet, raw, lean|203|19.4
Lamb, neck fillet, slices, grilled, lean and fat|302|26.3
Lamb, neck fillet, slices, grilled, lean|284|27.9
Lamb, neck fillet, strips, stir-fried  in corn oil, lean|278|24.4
Lamb, neck fillet, strips, stir-fried in corn oil, lean and fat|301|23.2
Lamb, rack of, lean, roasted|225|27.1
Lamb, rack of, raw, lean and fat|283|17.3
Lamb, rack of, roasted, lean and fat|363|23
Lamb, shoulder joint, roasted, lean and fat|282|25.9
Lamb, shoulder joint, roasted, lean|235|28.4
Lamb, shoulder, diced, kebabs, grilled, lean and fat|288|28.5
Lamb, shoulder, half bladeside, pot-roasted, lean and fat|324|23.5
Lamb, shoulder, half bladeside, pot-roasted, lean|234|26.2
Lamb, shoulder, half knuckle, braised, lean and fat|302|22.9
Lamb, shoulder, half knuckle, braised, lean|212|25.1
Lamb, shoulder, raw, lean and fat|235|17.6
Lamb, shoulder, whole, roasted, lean and fat|298|24.7
Lamb, shoulder, whole, roasted, lean|218|27.2
Lamb, stewing, pressure cooked, lean and fat|291|25.7
Lamb, stewing, pressure cooked, lean|248|28.7
Lamb, stewing, raw, lean and fat|203|22.5
Lamb, stewing, stewed, lean and fat|279|24.4
Lamb, stewing, stewed, lean|240|26.6
Lancashire hotpot (homemade)|119|7.3
Langoustine, boiled|86|19.7
Lard|891|0
Lasagne, homemade, with extra lean minced beef|160|10.1
Lasagne, spinach, wholemeal (homemade)|93|4.2
Lasagne, vegetable, wholemeal (homemade)|106|4.8
Lasagne, vegetable|117|4.8
Lassi, sweetened|65|2.6
Laverbread|52|3.2
Leeks in cheese sauce, made with semi-skimmed milk (homemade)|82|4
Leeks in cheese sauce, made with skimmed milk (homemade)|79|4
Leeks in cheese sauce, made with whole milk (homemade)|87|4
Leeks, boiled|16|1.2
Leeks, raw|23|1.5
Leeks, roasted in rapeseed oil|41|1.7
Lemon chicken (homemade)|150|16.9
Lemon curd (homemade)|350|4.2
Lemon curd|266|0.6
Lemon juice, fresh|7|0.3
Lemon sole, goujons, baked|187|16
Lemon sole, grilled|91|21.5
Lemon sole, raw|73|16.7
Lemon sole, steamed|95|21.7
Lemonade (homemade)|63|0
Lemons, peeled|14|0.8
Lemons, whole, without pips|19|1
Lentil and nut roast (homemade)|222|10.6
Lentil and nut roast, with egg (homemade)|218|10.8
Lentil and potato pie (homemade)|111|5.3
Lentil and rice roast (homemade)|131|5.1
Lentil and rice roast, with egg (homemade)|131|5.5
Lentil cutlets, fried in vegetable oil (homemade)|199|8.5
Lentil pie (homemade)|175|6.9
Lentil roast (homemade)|139|7.7
Lentil roast, with egg (homemade)|141|8.2
Lentils, green and brown, whole, dried, raw|297|24.3
Lentils, red, split, dried, raw|311|25.6
Lime juice cordial, diluted|22|0
Lime juice cordial, undiluted|112|0.1
Lime juice, fresh|9|0.4
Limes|9|0.7
Ling, raw|82|18.8
Liqueurs, cream|305|3
Liqueurs, high strength|314|0
Liqueurs, low-medium strength|262|0
Liquorice allsorts|349|3.7
Liver and bacon, fried (homemade)|247|28.9
Liver and onions, stewed (homemade)|142|14.7
Liver sausage|226|13.4
Liver, calf, fried in corn oil|176|22.3
Liver, calf, raw|104|18.3
Liver, chicken, fried in corn oil|169|22.1
Liver, chicken, raw|92|17.7
Liver, lamb, fried in corn oil|237|30.1
Liver, lamb, raw|137|20.3
Liver, ox, raw|155|21.1
Liver, ox, stewed|198|24.8
Liver, pig, raw|113|21.3
Liver, pig, stewed|189|25.6
Lobster, boiled|103|22.1
Loganberries, raw|17|1.1
Loganberries, stewed with sugar|50|0.8
Loganberries, stewed without sugar|14|0.9
Lollies, containing ice-cream|118|1.4
Lollies, with real fruit juice|73|0.1
Longans, canned in syrup, drained|67|0.4
Longans, canned in syrup, whole contents|63|0.3
Longans, dried|286|4.9
Loquats, raw|28|0.7
Lotus tubers, raw|51|2.1
Lucozade|60|0
Luncheon meat, Chinese, steamed|288|11.9
Lychees, raw|58|0.9
Macadamia nuts, salted|748|7.9
Macaroon (homemade)|442|9.9
Mackerel, grilled|283|20.3
Mackerel, raw|233|18
Mammie apple|60|0.5
Mandarin oranges, canned in juice, whole contents|32|0.7
Mango, unripe, green flesh, raw|46|0.5
Mangosteen|73|0.6
Marjoram, dried|271|12.7
Marmalade|261|0.1
Marrow, boiled|9|0.4
Marrow, parwal, raw|14|1.6
Marrow, raw|12|0.5
Marzipan (homemade)|460|10.4
Marzipan, white and yellow|389|5.3
Matoki, boiled|91|1.3
Matoki, raw|90|1.2
Mayonnaise (homemade)|786|1.7
Mchicha (homemade)|73|3.6
Meat loaf (homemade)|213|16.6
Meat spread|192|15.7
Meatballs, pork and beef, in tomato sauce (homemade)|123|10
Medlars|42|0.5
Melon seeds|583|28.5
Melon, Canteloupe-type|19|0.6
Melon, Galia|24|0.5
Melon, average|24|0.5
Melon, yellow flesh|29|0.5
Meringue (homemade)|385|6.3
Meringue, with cream (homemade)|331|2.9
Methi aloo (homemade)|142|2.7
Milk bread (homemade)|289|8.8
Milk drink, fermented, with probiotics|70|3
Milk shake, powder, made up with semi-skimmed milk|70|3.3
Milk shake, powder, made up with skimmed milk|59|3.3
Milk shake, powder, made up with whole milk|86|3.3
Milk shake, powder|388|1.3
Milk, condensed, whole, sweetened|310|7.4
Milk, evaporated, light|107|7.8
Milk, evaporated, whole|166|8.4
Milk, flavoured, pasteurised, chocolate|72|3.6
Milk, flavoured, pasteurised, strawberry, banana|64|3.6
Milk, goats, pasteurised|62|3.1
Milk, semi-skimmed, UHT|46|3.3
Milk, sheeps, raw|93|5.4
Milk, skimmed, UHT|33|3.4
Milk, skimmed, dried, fortified|348|36.1
Milk, whole, UHT|66|3.2
Milkshake, thick, takeaway|88|3.7
Milky Way and own brand equivalents|444|3.8
Mince pies, homemade, individual|436|4.2
Mince pies|377|3.8
Mincemeat, vegetarian (homemade)|306|1.7
Mincemeat|274|0.6
Minibreads, toasted|423|10.5
Mint sauce (homemade)|85|0.8
Mint sauce|101|1.6
Mint, dried|279|24.8
Mint, fresh|43|3.8
Mixed herbs, dried|261|12.1
Molasses|266|0
Monkfish, grilled|96|22.7
Monkfish, raw|66|15.7
Mooli paratha (homemade)|171|5.9
Moussaka (homemade)|128|8.5
Moussaka, vegetable (homemade)|133|4.4
Moussaka, vegetable|98|5.9
Mousse, chocolate, low fat|123|5.5
Mousse, fruit|143|4.5
Muesli, Swiss style, no added sugar or salt, unfortified|357|9.8
Muffins, American style, chocolate chip (homemade)|384|6.3
Muffins, English style, white|223|10
Muffins, bran (homemade)|263|8.2
Mulberries, whole fruit, raw|36|1.3
Mulberries, whole fruit, stewed with sugar|65|1
Mulberries, whole fruit, stewed without sugar|30|1.1
Mullet, Grey, grilled|150|25.7
Mullet, Grey, raw|115|19.8
Mullet, Red, grilled|121|20.4
Mullet, Red, raw|109|18.7
Mushroom, dried|159|21.8
Mushrooms, Chinese, dried, raw|284|10
Mushrooms, Jew's ear, tender, dried, raw|279|6.9
Mushrooms, Jew's ear, tender, dried, soaked, raw|29|0.7
Mushrooms, Jew's ear, tough, dried, raw|325|4.8
Mushrooms, Jew's ear, tough, dried, soaked, raw|76|1.1
Mushrooms, oyster, raw|8|1.6
Mushrooms, shiitake, cooked|55|1.6
Mushrooms, shiitake, dried, raw|296|9.6
Mushrooms, white, fried in corn oil|106|1.4
Mushrooms, white, fried in rapeseed oil|106|1.4
Mushrooms, white, fried in salted butter|106|1.4
Mushrooms, white, stewed|9|1.4
Mussels in white wine sauce, cooked|82|9.7
Mussels, purchased cooked|104|17.7
Mussels, raw|74|12.1
Mustard and cress, raw|13|1.6
Mustard leaves, boiled|17|2
Mustard leaves, raw|27|2.5
Mustard powder|452|28.9
Mustard, powder, made up|226|14.5
Mustard, smooth|139|7.1
Mustard, wholegrain|140|8.2
Nectarines, flesh and skin, raw|43|1
Noodles, egg, fine, dried, boiled|129|4.7
Noodles, egg, fried with spring onions (homemade)|244|5
Noodles, egg, thick, dried, boiled|143|5
Nougat (homemade)|413|5.2
Nut and rice roast, mixed nuts (homemade)|346|12
Nut and rice roast, mixed nuts with egg (homemade)|333|12.1
Nut and seed roast, mixed nuts and sunflower seeds (homemade)|349|12.9
Nut and seed roast, mixed nuts and sunflower seeds with egg (homemade)|335|13
Nut and vegetable roast, mixed nuts (homemade)|314|11.1
Nut and vegetable roast, mixed nuts with egg (homemade)|304|11.3
Nut croquettes, fried in sunflower oil (homemade)|351|9.3
Nut croquettes, fried in vegetable oil (homemade)|351|9.3
Nut cutlets, fried in sunflower oil|289|4.8
Nut cutlets, fried in vegetable oil|289|4.8
Nut cutlets, grilled|212|5.1
Nut roast (homemade)|335|13.2
Nut roast, mixed nuts with egg (homemade)|338|13.3
Nut, mushroom and rice roast (homemade)|260|7.8
Oatcakes (homemade)|411|9.5
Oatcakes, plain|453|9.3
Octopus, raw|83|17.9
Oil, coconut|899|0
Oil, cod liver|899|0
Oil, corn|899|0
Oil, cottonseed|891|0
Oil, evening primrose|899|0
Oil, grapeseed|899|0
Oil, hazelnut|899|0
Oil, palm|899|0
Oil, peanut (groundnut)|899|0
Oil, safflower|899|0
Oil, sesame|898|0.2
Oil, soya|899|0
Oil, vegetable, average|899|0
Oil, walnut|899|0
Oil, wheatgerm|899|0
Okra with tomatoes and onion, Greek (homemade)|180|2.8
Okra with tomatoes and onion, West Indian (homemade)|98|3
Okra, boiled|16|1.8
Okra, raw|31|2.8
Okra, stir-fried in corn oil|269|4.3
Olives, green, in brine, drained, flesh and skin|103|0.9
Omelette, Spanish (homemade)|112|5.6
Omelette, curried (homemade)|370|8.4
Onion sauce, made with semi-skimmed milk (homemade)|88|3
Onion sauce, made with skimmed milk (homemade)|80|3.1
Onion sauce, made with whole milk (homemade)|91|3.3
Onions, baked|43|1.2
Onions, boiled|25|0.7
Onions, dried, raw|309|8.8
Onions, fried in butter|95|1.2
Onions, fried in corn oil|95|1.2
Onions, fried in lard|95|1.2
Onions, fried in rapeseed oil|95|1.2
Onions, fried in sunflower oil|95|1.2
Onions, pickled, drained|24|0.9
Orange juice, ambient, UHT|34|0.6
Orange juice, freshly squeezed|33|0.6
Orange roughy, raw|126|14.7
Ortaniques|49|1
Ovaltine powder, made up with semi-skimmed milk|81|3.9
Ovaltine powder, made up with skimmed milk|70|3.9
Ovaltine powder, made up with whole milk|96|3.8
Ovaltine, powder|358|7.3
Oxtail, meat only, stewed with added salt|243|30.5
Oxtail, raw|171|20
Oysters, raw|65|10.8
Pak choi, steamed|14|1.5
Pakora, vegetable, takeaway and restaurant|293|8.4
Pakora/bhajia, aubergine, fried in vegetable oil (homemade)|294|7.9
Pakora/bhajia, cauliflower, fried in vegetable oil (homemade)|320|9.2
Pakora/bhajia, onion, fried in vegetable oil (homemade)|270|11.2
Pakora/bhajia, potato and cauliflower, fried in vegetable oil (homemade)|325|8.6
Pakora/bhajia, potato, carrot and pea, fried in vegetable oil (homemade)|355|12.5
Pakora/bhajia, potato, fried in vegetable oil (homemade)|315|9.2
Pakora/bhajia, spinach, fried in vegetable oil (homemade)|360|14.6
Pakoras (homemade)|173|8.1
Pancakes (served with crispy duck), pancakes only, takeaway|305|7.8
Pancakes, savoury, made with semi-skimmed milk (homemade)|203|6.9
Pancakes, savoury, made with skimmed milk (homemade)|193|6.9
Pancakes, savoury, wholemeal, made with whole milk (homemade)|209|7.6
Pancakes, stuffed with vegetables (homemade)|113|4.1
Pancakes, stuffed with vegetables, wholemeal (homemade)|115|4.4
Pancakes, sweet, made with semi skimmed milk (homemade)|234|6.3
Pancakes, sweet, made with skimmed milk (homemade)|234|6.3
Pancakes, sweet, made with whole milk (homemade)|254|6.3
Pangasius, baked|109|21.8
Pangasius, poached|102|20.5
Pangasius, raw|74|14.9
Papadums, takeaway|501|11.5
Papaya, raw|44|0.7
Papaya, unripe, green flesh, raw|27|0.9
Paratha (homemade)|333|7.8
Parrot fish, raw|83|19.9
Parsley, dried|181|15.8
Parsley, fresh|34|3
Parsnip, boiled|66|1.2
Parsnip, raw|64|1.8
Parsnip, roasted in rapeseed oil|158|2.4
Partridge, meat only, roasted|212|36.7
Passion fruit juice|47|0.8
Passion fruit, flesh and pips|36|2.6
Pasta and sauce mixes, dried, raw|358|12.8
Pasta shapes, coloured, flavoured, dried, raw|341|11
Pasta with ham and mushroom sauce (homemade)|132|5.7
Pasta, egg, fresh, filled with cheese and tomato, boiled|193|8.7
Pasta, egg, fresh, filled with cheese only, boiled|216|10.5
Pasta, egg, fresh, filled with green vegetables/herbs and cheese, boiled|195|8.7
Pasta, egg, fresh, filled with meat, boiled|200|10.1
Pasta, egg, fresh, filled with mushrooms, boiled|173|8.1
Pasta, egg, fresh, raw|282|10.6
Pasta, egg, white, dried, raw|365|12.9
Pasta, egg, white, tagliatelle, fresh, boiled|152|5.8
Pasta, plain, fresh, boiled|159|6.6
Pasta, ravioli, meat filling, canned in tomato sauce|77|2.3
Pasta, spaghetti, canned, in tomato sauce|72|2.1
Pasta, white,  twists, fusilli, dried, boiled|146|4.8
Pasta, wholewheat, spaghetti, dried, raw|329|12.6
Pastichio|150|7
Pastries, Asian|538|6.3
Pastries, Danish|446|4.9
Pastries, Greek, baklava|456|6.7
Pastries, chocolate eclairs, cream filled|387|6.1
Pastries, chocolate eclairs, fresh (homemade)|381|4.1
Pastries, cream filled|415|3.3
Pastry, cheese, shortcrust (homemade)|491|13.2
Pastry, choux, cooked (homemade)|313|8.4
Pastry, choux, uncooked (homemade)|203|5.5
Pastry, filo, cooked|363|10
Pastry, filo, uncooked|278|7.6
Pastry, flaky, cooked (homemade)|540|5.7
Pastry, flaky, uncooked (homemade)|409|4.3
Pastry, flaky/puff, cooked|486|6.7
Pastry, flaky/puff, uncooked|384|5.3
Pastry, shortcrust, cooked (homemade)|509|6.6
Pastry, shortcrust, cooked|547|6.9
Pastry, shortcrust, uncooked (homemade)|435|5.7
Pastry, shortcrust, uncooked|453|5.7
Pastry, wholemeal, cooked (homemade)|487|8.3
Pastry, wholemeal, uncooked (homemade)|421|7.2
Pasty, vegetable (homemade)|301|4.2
Pasty, vegetable, wholemeal (homemade)|272|4.9
Pate, liver|349|12.6
Pate, meat, reduced fat|191|18
Pate, tuna|312|16.2
Patra leaves, raw|39|4
Pavlova, toffee/chocolate, no fruit|370|3.8
Pavlova, with fruit and cream|244|2.7
Peach melba (homemade)|170|1.7
Peaches, canned in juice, whole contents|39|0.6
Peaches, canned in syrup, whole contents|55|0.5
Peanut brittle (homemade)|483|8.6
Peanuts and raisins|436|15.4
Peanuts, dry roasted|590|25.7
Peanuts, kernel only, plain, unsalted|564|25.8
Peanuts, raisins and chocolate chips|445|12.4
Pears, Nashi, flesh and skin, raw|29|0.3
Pears, average, raw|44|0.3
Pears, average, stewed with sugar|72|0.2
Pears, average, stewed without sugar|38|0.3
Pears, canned in juice, whole contents|33|0.3
Pears, dried|207|1.6
Peas, boiled|79|6.7
Peas, canned in water, re-heated, drained|59|5.3
Peas, dried, boiled|109|6.9
Peas, dried, raw|303|21.6
Peas, frozen, microwaved|71|5.7
Peas, frozen, raw|68|5.3
Peas, mange-tout, boiled|32|3.3
Peas, mange-tout, raw|32|3.6
Peas, mange-tout, stir-fried in rapeseed oil|69|2.8
Peas, marrowfat, canned, re-heated, drained|87|6.9
Peas, mushy, canned, re-heated|81|5.8
Peas, raw|83|6.9
Peas, split, dried, boiled|126|8.3
Peas, split, dried, raw|328|22.1
Peas, sugar-snap, boiled|33|3.1
Peas, sugar-snap, raw|34|3.4
Pecan nuts, kernel only|689|9.2
Peel, mixed|287|0.3
Pepper, capsicum, red, boiled|17|0.8
Pepper, capsicum, yellow, boiled|26|0.9
Pepper, capsicum, yellow, raw|23|0.8
Pepper, cayenne, ground|318|12
Peppermint creams (homemade)|366|0.7
Peppermints|393|0.5
Peppers, capsicum, chilli, green, raw|20|2.9
Peppers, capsicum, chilli, red, raw|26|1.8
Peppers, capsicum, green, boiled|18|1
Peppers, capsicum, green, raw|15|0.8
Peppers, green, stuffed with rice (homemade)|77|1.7
Peppers, green, stuffed with vegetables, cheese topping (homemade)|80|2.6
Peppers, stuffed with beef, rice and vegetables (homemade)|99|6.2
Pesto sauce (homemade)|501|19
Pesto, green|420|5.6
Pesto, red|317|5
Pheasant, meat only, roasted|220|27.9
Physalis, fruit only|53|1.8
Piccalilli|84|1
Pickle, sweet|111|0.6
Pie, Cottage (homemade)|126|6.3
Pie, Quorn and vegetable|174|7.6
Pie, apple, one crust (homemade)|198|1.8
Pie, apple, pastry top and bottom (homemade)|268|2.9
Pie, apple, pastry, double crust, deep filled|256|3.3
Pie, apple, pastry, double crust|245|3.8
Pie, apple, wholemeal, one crust (homemade)|190|2.3
Pie, apple, wholemeal, pastry top and bottom (homemade)|254|3.6
Pie, banoffee|319|3.8
Pie, beef, puff or shortcrust pastry, family size|220|8.9
Pie, cheese and potato (homemade)|132|5
Pie, chicken and mushroom, single crust (homemade)|202|13.6
Pie, fish, white fish (homemade)|101|8.6
Pie, fish, white fish, baked|124|6.6
Pie, fruit, individual|361|3.1
Pie, fruit, one crust (homemade)|190|2.1
Pie, fruit, pastry top and bottom (homemade)|262|3.1
Pie, fruit, pastry top and bottom, blackcurrant (homemade)|264|3.2
Pie, fruit, wholemeal, one crust (homemade)|182|2.5
Pie, fruit, wholemeal, pastry top and bottom (homemade)|253|4
Pie, fruit, wholemeal, pastry top and bottom, blackcurrant (homemade)|250|3.9
Pie, fruit, wholemeal, with pie filling (homemade)|261|4
Pie, fruit, with pie filling (homemade)|277|3.2
Pie, game (homemade)|381|12.2
Pie, lemon meringue|251|2.9
Pie, lentil and cheese (homemade)|182|11
Pie, spinach (homemade)|177|6.2
Pie, steak and kidney, double crust (homemade)|305|14.6
Pie, steak and kidney, single crust (homemade)|243|17
Pie, turkey, single crust (homemade)|205|13.8
Pie, vegetable (homemade)|160|2.9
Pie, vegetable, wholemeal (homemade)|151|3.4
Pigeon, meat only, roasted|187|29
Pilaf, rice with spinach (homemade)|104|3.7
Pilaf, rice with tomato (homemade)|147|2.9
Pilau, egg and potato (homemade)|124|4.4
Pilau, egg and potato, brown rice (homemade)|117|4.7
Pilau, mushroom (homemade)|138|2.5
Pilau, prawn (homemade)|149|5.2
Pilau, vegetable (homemade)|112|3.3
Pine nuts, kernel only|688|14
Pineapple juice, unsweetened|41|0.3
Pineapple, canned in juice, whole contents|47|0.3
Pineapple, canned in syrup, whole contents|64|0.5
Pineapple, dried|303|3.3
Pinni (homemade)|527|5.4
Pistachio nuts, kernel only, roasted and salted|601|17.9
Pizza base, raw|290|7.8
Pizza, fish topped, takeaway|226|13.3
Pizza, ham and pineapple|260|13.5
Pizza, tomato (homemade)|193|3.3
Pizza, vegetarian, retail and takeaway|216|10.8
Plaice, baked|99|21.3
Plaice, in batter, fried in blended oil|257|15.2
Plaice, in batter, fried in retail blend oil|257|15.2
Plaice, in batter, fried in sunflower oil|257|15.2
Plaice, in breadcrumbs, baked|243|14.4
Plaice, raw|76|16.4
Plaice, steamed|91|19.5
Plantain, boiled|112|0.8
Plantain, green flesh, raw|117|1.1
Plantain, ripe, fried in rapeseed oil|267|1.5
Plums, Victoria, flesh and skin, raw|39|0.6
Plums, Victoria, stewed without sugar|34|0.5
Plums, average, flesh and skin, stewed without sugar|30|0.5
Plums, average, stewed with sugar, flesh and skin|70|0.5
Plums, dessert, flesh and skin, raw|41|0.6
Plums, yellow, flesh and skin, raw|25|0.5
Polenta, hydrated, raw|68|1.9
Pollock, Alaskan, baked|124|28.2
Pollock, Alaskan, raw|72|16.4
Pollock, Alaskan, steamed|120|27.4
Pomegranate juice drink|44|0.2
Pomegranate, flesh and pips|51|1.3
Pomelo|30|0.6
Pomfret, black, raw|99|18.8
Pomfret, white, raw|92|18.3
Pork chops in mustard and cream (homemade)|263|15.5
Pork pie, individual|370|9.9
Pork scratchings|606|47.9
Pork, belly joint, roasted, lean and fat|293|25.1
Pork, belly joint/slices, grilled, lean and fat|320|27.4
Pork, belly joint/slices, raw, lean and fat|258|19.1
Pork, crackling, cooked|550|36.2
Pork, diced, casseroled, lean and fat|203|36.3
Pork, diced, casseroled, lean|195|36.8
Pork, diced, kebabs, grilled, lean and fat|208|37.4
Pork, diced, kebabs, grilled, lean|200|37.9
Pork, diced, raw, lean and fat|132|22.8
Pork, diced, raw, lean|122|23.1
Pork, fat, average, cooked|515|14.2
Pork, fat, average, raw|548|10.1
Pork, fillet medallions, grilled, lean and fat|161|35.9
Pork, fillet medallions, raw, lean and fat|106|22.6
Pork, fillet medallions, raw, lean|96|22.8
Pork, fillet strips, stir-fried in rapeseed oil, lean|168|35.8
Pork, hand, shoulder joint, raw, lean and fat|218|18.1
Pork, hand, shoulder joint, raw, lean|121|20.8
Pork, hand, shoulder joint, roasted, lean and fat|259|27.5
Pork, hand, shoulder joint, roasted, lean|202|30.8
Pork, lean, average, raw|116|22.2
Pork, leg joint, raw, lean and fat, trimmed|142|22.4
Pork, leg joint, raw, lean and fat|215|19.9
Pork, leg joint, raw, lean|122|23.1
Pork, leg joint, roasted, lean and fat, trimmed|203|32.5
Pork, leg joint, roasted, lean and fat|261|29.6
Pork, leg joint, roasted, lean|186|33.3
Pork, loin chops, grilled, lean and fat|237|33.3
Pork, loin chops, raw, lean and fat|191|21.3
Pork, loin chops, roasted, lean and fat|247|36.2
Pork, loin chops, roasted, lean|196|39.6
Pork, loin medallions, raw, lean and fat, trimmed|122|23.4
Pork, loin medallions, raw, lean and fat|141|23
Pork, loin medallions, raw, lean|116|24.8
Pork, loin steaks, fried in rapeseed oil, lean and fat|235|31.7
Pork, loin steaks, fried in rapeseed oil, lean|178|33.9
Pork, loin steaks, grilled, lean and fat, trimmed|210|34.4
Pork, loin steaks, grilled, lean and fat|247|32.7
Pork, loin steaks, grilled, lean|194|35.1
Pork, loin steaks, raw, lean and fat, trimmed|140|22.5
Pork, loin steaks, raw, lean and fat|187|21.4
Pork, loin steaks, raw, lean|110|23.2
Pork, loin steaks, stewed, lean and fat|212|31.3
Pork, loin steaks, stewed, lean|157|33.2
Pork, mince, raw|164|19.2
Pork, mince, stewed|191|24.4
Pork, shoulder chops (collar), braised, lean and fat|247|28.1
Pork, shoulder chops (collar), braised, lean|213|30.5
Pork, shoulder chops (collar), raw, lean and fat|186|18.5
Pork, shoulder joint (collar), pot-roasted, lean and fat|260|24.4
Pork, shoulder joint (collar), pot-roasted, lean|201|30
Pork, shoulder joint (collar), raw, lean and fat|218|17.6
Pork, shoulder steaks (collar), grilled, lean and fat|292|29.2
Pork, shoulder steaks (collar), raw, lean and fat|168|18.7
Pork, spare ribs, 'barbecue style' (homemade)|302|20.8
Pork, spare ribs, in black bean sauce, meat and sauce only (homemade)|216|14.3
Pork, spare ribs, raw, lean and fat|195|18.7
Pork, stir-fried with vegetables (homemade)|103|16.4
Pork, sweet and sour, made with lean pork (homemade)|162|14.5
Pork, sweet and sour, made with sweet and sour cook in sauce|148|15.3
Pork, trotters and tails, boiled with added salt|280|19.8
Porridge oats, unfortified, cooked, made up with semi-skimmed milk|84|4.6
Porridge, made with whole milk|112|4.9
Port|157|0.1
Pot savouries, made up|103|3.3
Pot savouries|365|11.6
Potato cakes, fried in rapeseed oil|210|3.9
Potato chips, crinkle cut, frozen, fried in corn oil|290|3.6
Potato chips, fine cut, frozen, fried in blended vegetable oil|364|4.5
Potato chips, fine cut, frozen, fried in corn oil|364|4.5
Potato chips, fine cut, frozen, fried in dripping|364|4.5
Potato chips, fried in beef dripping, from takeaway fish and chip shops|214|3.5
Potato chips, fried in palm oil, from takeaway fish and chip shops|214|3.5
Potato chips, fried in rapeseed oil, from takeaway fish and chip shops|214|3.5
Potato chips, homemade, fried in corn oil|197|3.2
Potato chips, homemade, fried in dripping|197|3.2
Potato chips, homemade, fried in rapeseed oil|202|3.6
Potato chips, homemade, fried in sunflower oil|197|3.2
Potato chips, microwave, cooked|221|3.6
Potato chips, oven ready, with batter, baked|202|3.4
Potato chips, straight cut, frozen, fried in blended oil|273|4.1
Potato chips, straight cut, frozen, fried in corn oil|273|4.1
Potato chips, straight cut, frozen, fried in dripping|273|4.1
Potato chips, thick cut, frozen, fried in corn oil|234|3.6
Potato crisps, low fat|458|6.6
Potato croquettes, fried in blended oil|214|3.7
Potato powder, instant, made up with semi-skimmed milk|67|2.4
Potato powder, instant, made up with skimmed milk|66|2.4
Potato powder, instant, made up with water|57|1.5
Potato powder, instant, made up with whole milk|76|2.4
Potato powder, instant, raw|320|8.4
Potato products, shaped, frozen, baked|190|2.5
Potato rings|480|3.6
Potato, leek and celery bake|122|4.4
Potatoes with onions and eggs, fried|316|7.8
Potatoes, duchesse|124|3.1
Potatoes, new and salad, boiled, flesh and skin|68|1.8
Potatoes, new and salad, raw|68|1.7
Potatoes, new, frozen, 'roast' in corn oil|157|2.5
Potatoes, old, baked|77|2.2
Potatoes, old, mashed with reduced fat spread|93|1.8
Potatoes, old, microwaved, flesh and skin|92|2.6
Potatoes, old, potato wedges, with skin, cooked in sunflower oil (homemade)|145|2.9
Potatoes, old, roasted in corn oil|161|2.6
Potatoes, old, roasted in lard|161|2.6
Potatoes, old, roasted in sunflower oil|161|2.6
Potatoes, old, wedges, with skin, homemade, cooked in rapeseed oil|145|2.9
Poussin, raw, meat and skin|202|19.1
Prawn crackers, takeaway|570|0.3
Prawns, king, grilled from raw|102|23.5
Prawns, king, raw|77|17.6
Prawns, standard, dried|377|83.1
Pre-mixed spirit based drinks|52|0
Prickly pears, flesh and seeds|49|0.7
Profiteroles with sauce, frozen|346|5.5
Prune juice|57|0.5
Prunes, canned in juice, whole contents|79|0.7
Prunes, flesh and skin, stewed with sugar|103|1.3
Prunes, flesh and skin, stewed without sugar|81|1.4
Prunes, flesh and skin|160|2.8
Prunes, ready-to-eat, semi-dried|149|2.3
Pudding, Christmas (homemade)|316|5
Pudding, Christmas|285|3
Pudding, Eve's pudding (homemade)|252|3.3
Pudding, Queen of Puddings (homemade)|195|5
Pudding, bread and butter (homemade)|137|6.3
Pudding, rice, canned, low fat|81|3.5
Pudding, rice, canned|85|3.3
Pudding, rice, homemade, with semi-skimmed milk|127|4.2
Pudding, rice, homemade, with skimmed milk|114|4.3
Pudding, rice, homemade, with whole milk|145|4.2
Pudding, sponge (homemade)|327|5.7
Pudding, sponge, canned|265|3.1
Pudding, sponge, with dried fruit (homemade)|332|5.5
Pudding, sponge, with jam or treacle (homemade)|333|5.3
Pudding, spotted dick (homemade)|344|4.5
Pudding, suet (homemade)|352|4.8
Pumpkin seeds|565|24.4
Pumpkin, boiled|12|0.6
Pumpkin, raw|13|0.7
Puri (homemade)|366|7.2
Quiche, Lorraine (homemade)|358|15.3
Quiche, Lorraine, shortcrust pastry|269|9.1
Quiche, Lorraine, wholemeal pastry (homemade)|354|15.8
Quiche, cheese and egg (homemade)|305|12.5
Quiche, cheese and egg, wholemeal (homemade)|294|13
Quiche, mushroom (homemade)|278|9.9
Quiche, mushroom, wholemeal (homemade)|267|10.5
Quiche, vegetable|289|8.1
Quinces|26|0.3
Quinoa, raw|309|13.8
Quorn korma|140|3.7
Rabbit, raw, meat only|137|21.9
Rabbit, stewed, meat only|114|21.2
Raddiccio, raw|14|1.4
Radish leaves, raw|33|3.5
Radish, red, flesh and skin, raw|12|0.7
Radish, white/mooli, raw|15|0.8
Raita (homemade)|57|4.4
Raita, yogurt and gram flour (homemade)|103|3.3
Rambutan|69|1
Rape leaves, raw|37|3.8
Raspberries, stewed with sugar|63|1.2
Raspberries, stewed without sugar|24|1.4
Ratatouille (homemade)|82|1.2
Re-fried beans|169|7.1
Red pea loaf|127|9.2
Red rice, boiled|129|3
Red snapper, fried in sunflower oil|126|24.5
Red snapper, raw|90|19.6
Redcurrants, raw|21|1.1
Redcurrants, stewed with sugar|53|0.9
Redcurrants, stewed without sugar|17|0.9
Redfish, raw|98|18.4
Relish, corn/cucumber/onion|144|1
Relish, tomato based|114|1.2
Rhubarb, stems only, raw|7|0.9
Rhubarb, stems only, stewed with sugar|48|0.9
Rhubarb, stems only, stewed without sugar|14|1
Rice and black-eye beans, brown rice|164|5.9
Rice and black-eye beans|170|5.6
Rice and pigeon peas, brown rice|157|5.2
Rice and pigeon peas|163|4.9
Rice and red kidney beans, brown rice|152|5.5
Rice and red kidney beans|158|5.2
Rice and split peas, brown rice|179|6.2
Rice and split peas|186|5.8
Rice, Thai fragrant, boiled|133|2.3
Rice, Thai fragrant, raw|352|6.4
Rice, brown, basmati, boiled|131|3.3
Rice, brown, basmati, raw|355|8.9
Rice, brown, easy cook, boiled|157|3.2
Rice, brown, easy cook, raw|366|7.5
Rice, egg fried, ready cooked, re-heated, not takeaway|169|3.9
Rice, pilau, plain (homemade)|134|2.5
Rice, red, raw|356|7
Rice, savoury, including chicken, beef, mushroom and vegetable varieties, dried, cooked|155|3.7
Rice, savoury, including chicken, beef, mushroom and vegetable varieties, dried, uncooked|369|8
Rice, white, Italian "Arborio" risotto, boiled|138|3.2
Rice, white, Italian Arborio risotto, raw|354|6.4
Rice, white, basmati, easy cook, boiled|138|3.5
Rice, white, basmati, easy cook, raw|350|8.1
Rice, white, long grain, easy cook, boiled|146|3
Rice, white, long grain, easy cook, raw|347|7
Rice, white, pudding, raw|352|5.6
Rice, wild, boiled|145|5.3
Rice, wild, raw|343|12.2
Risotto, chicken (homemade)|173|8.9
Risotto, plain (homemade)|184|3.3
Risotto, vegetable, brown rice|136|4
Risotto, white rice, vegetable (homemade)|139|3.8
Rissoles, brown rice, fried in sunflower oil|216|5.6
Rissoles, brown rice, fried in vegetable oil|216|5.6
Rissoles, chick pea, fried in sunflower oil|243|8
Rissoles, chick pea, fried in vegetable oil|243|8
Rissoles, lentil, fried in sunflower oil|211|8.9
Rissoles, lentil, fried in vegetable oil|211|8.9
Rissoles, vegetable, fried in sunflower oil|121|1.5
Rissoles, vegetable, fried in vegetable oil|121|1.5
Rock Salmon/Dogfish, in batter, fried in blended oil|295|14.7
Rock Salmon/Dogfish, in batter, fried in dripping|295|14.7
Rock Salmon/Dogfish, in batter, fried in retail blend oil|295|14.7
Rock Salmon/Dogfish, in batter, fried in sunflower oil|295|14.7
Rock Salmon/Dogfish, raw|154|16.6
Rock cakes (homemade)|386|5.3
Rocket, raw|18|3.6
Roe, cod, hard, coated in batter, fried|189|12.4
Roe, cod, hard, raw|104|21.7
Roe, herring, soft, raw|91|16.8
Rohu, raw|79|16.6
Rosemary, dried|331|4.9
Rosemary, fresh|99|1.4
Roulade, spinach|182|10.1
Rum baba (homemade)|222|3.7
Rusks|396|6.5
Saag (homemade)|111|3.3
Saffron|310|11.4
Sage, dried, ground|315|10.6
Sage, fresh|119|3.9
Sago, raw|355|0.2
Salad cream, reduced fat|157|1
Salad, Greek|131|2.7
Salad, Waldorf|196|1.5
Salad, beetroot and onion in French dressing|71|1.9
Salad, green|13|1
Salad, pasta, vegetables and mayonnaise|150|3.7
Salad, potato, with French dressing|111|1.5
Salad, potato, with mayonnaise|158|1.5
Salad, potato, with mayonnaise|239|1.6
Salad, rice (homemade)|168|3.1
Salad, rice, brown|160|3.5
Salad, tomato and onion|45|0.6
Salad, wholemeal pasta, with vegetables and mayonnaise|131|3.1
Salami snack|504|25.1
Salmis of pheasant (homemade)|106|9.9
Salmon en croute|288|11.8
Salmon, farmed, baked|232|25.2
Salmon, farmed, steamed|261|23.6
Salmon, red, canned in brine, drained|160|23.5
Salmon, red, canned in brine, skinless and boneless, drained|153|23.2
Salmon, smoked (hot-smoked)|186|25.4
Salmon, wild, baked|215|26.5
Salmon, wild, grilled|210|25.9
Salmon, wild, raw|179|22.1
Salmon, wild, steamed|206|25.3
Salsify, boiled|23|1.1
Salsify, raw|27|1.3
Salted fish, Chinese, bones removed, steamed|155|33.9
Salt|0|0
Sambar (homemade)|49|3.1
Samosas, lamb, baked (homemade)|288|11.1
Samosas, lamb, deep fried in rapeseed oil (homemade)|379|8.1
Sandwich, white bread, bacon, lettuce and tomato|230|8.2
Sandwich, white bread, cheddar cheese and pickle|282|12
Sandwich, white bread, chicken salad|172|10.7
Sandwich, white bread, egg mayonnaise|243|8.8
Sandwich, white bread, ham salad|163|8.2
Sandwich, white bread, tuna mayonnaise|237|12.5
Sapodilla|69|0.6
Sardines, canned in olive oil, drained|220|23.3
Sardines, canned in sunflower oil, drained|220|23.3
Sardines, grilled|172|25.4
Sardines, raw|134|19.8
Sauce, Chinese cook in, sweet & sour|94|0.5
Sauce, Chinese stir fry|92|1.4
Sauce, Indian cook in, korma/tikka masala|133|1.7
Sauce, cheese, packet mix, dry|486|19.3
Sauce, curry, onion, with butter (homemade)|252|1.2
Sauce, curry, onion, with vegetable oil (homemade)|298|1
Sauce, curry, sweet, UK type (homemade)|92|1.1
Sauce, curry, tomato and onion (homemade)|201|1.7
Sauce, dry, casserole mix, made up|35|1.1
Sauce, dry, casserole mix|330|9.7
Sauce, duck a l'orange|66|0.5
Sauce, pasta, carbonara type|151|4.9
Sauce, pasta, four cheese|129|5.1
Sauce, pasta, tomato based, for bolognese|44|1.5
Sauce, pasta, tomato based, napoletana|65|1.5
Sauce, pasta, tomato based, reduced fat|33|1.4
Sauce, pasta, tomato based, with added vegetables|46|1.4
Sauce, pasta, white, with ham and mushrooms (homemade)|129|7.3
Sauce, sweet and sour, take-away|157|0.2
Sauce, tomato and mushroom (homemade)|46|1.4
Sauce, tomato based (homemade)|70|1.5
Sauce, traditional cook in, tomato based|43|0.9
Sauce, traditional cook in, white sauce based|105|1.6
Sauces, Indian cook in, other|67|1.4
Sauerkraut|9|1.1
Sausage rolls, short pastry (homemade)|395|9.9
Sausages, beef, fried in vegetable oil|267|17.6
Sausages, beef, raw|258|12.7
Sausages, pork, chilled, fried in vegetable oil|308|13.9
Sausages, pork, frozen, fried in vegetable oil|316|13.8
Sausages, pork, frozen, grilled|289|14.8
Sausages, pork, raw|309|11.9
Sausages, pork, reduced fat, fried in vegetable oil|144|14.9
Sausages, pork, reduced fat, raw|141|14.4
Sausages, premium, fried in vegetable oil|256|17.9
Sausages, premium, grilled|275|19
Sausages, premium, raw|254|13.8
Saveloy, unbattered, takeaway|296|13.8
Scallops, steamed|118|23.2
Scampi, coated in breadcrumbs, baked|232|11.6
Scampi, coated in breadcrumbs, fried in sunflower oil|243|10.6
Scampi, in breadcrumbs, frozen, fried in rapeseed oil|243|10.6
Scones, cheese (homemade)|358|10.1
Scones, fruit, wholemeal (homemade)|322|7.7
Scones, fruit|338|6.5
Scones, plain (homemade)|352|7.2
Scones, plain|346|7.2
Scones, potato (homemade)|279|4.8
Scones, wholemeal (homemade)|319|8.2
Scotch broth (homemade)|74|6.8
Scotch pancakes (homemade)|270|6.6
Scotch pancakes|270|5.6
Seafood selection|87|15.6
Seafood sticks|102|7.3
Seakale, stem only, boiled|8|1.4
Seaweed, Irish moss, raw|8|1.5
Seaweed, kombu, dried, raw|43|7.1
Seaweed, nori, dried, raw|136|30.7
Seaweed, wakame, dried, raw|71|12.4
Semolina, raw|349|10.6
Sesame prawn toast, takeaway|382|12.9
Sesame seeds|598|18.2
Sev/ganthia (homemade)|478|18.8
Sevyian (homemade)|119|3.8
Shallots, raw|20|1.5
Shandy, 50% lager (homemade)|23|0.2
Shandy, bottled or canned|24|0
Shark, raw|102|23
Sharon fruit|73|0.8
Shepherd's pie, vegetable|101|1.9
Shepherd's pie, vegetable|114|4.5
Sherry, medium|116|0.1
Shish kebab, meat only|206|29
Shish kebabs, with onions and peppers (homemade)|206|12.8
Shortbread|515|5.3
Shortcake, caramel, chocolate covered|466|4.7
Shrimps, boiled|117|23.8
Shrimps, canned in brine, drained|94|20.8
Shrimps, dried|245|55.8
Shrimps, frozen|73|16.5
Skate, grilled|79|18.9
Skate, raw|64|15.1
Smartie-type sweets|456|5.4
Smoothies|49|0.5
Sorbet, fruit|97|0.2
Souffle, cheese (homemade)|237|11.6
Souffle, plain (homemade)|177|7.7
Soup, French onion (homemade)|41|0.9
Soup, broccoli and stilton, carton, chilled|51|2.3
Soup, carrot and coriander, carton, chilled|45|0.9
Soup, carrot and orange (homemade)|20|0.3
Soup, chicken noodle, dried, as served|19|1
Soup, chicken noodle, dried|322|17.1
Soup, chicken, cream of, canned, condensed|85|2.6
Soup, gazpacho (homemade)|46|0.8
Soup, goulash (homemade)|106|7.7
Soup, instant, dried, as served|37|0.6
Soup, lentil (homemade)|121|5.9
Soup, lentil, canned|46|3.1
Soup, low calorie, canned|33|0.9
Soup, minestrone (homemade)|60|2.1
Soup, minestrone, canned|31|1.1
Soup, mulligatawny (homemade)|90|1.9
Soup, mushroom, carton, chilled|48|1.5
Soup, mushroom, cream of, canned|46|1.1
Soup, oxtail, canned|44|2.4
Soup, pea and ham (homemade)|73|4.1
Soup, potato and leek (homemade)|56|1.5
Soup, tomato, carton, chilled|37|0.9
Soup, vegetable (homemade)|55|1
Spaghetti bolognese (homemade)|151|8.1
Spinach, baby, boiled|20|3.2
Spinach, dried|211|24.3
Spinach, frozen, boiled|21|3.1
Spinach, mature, raw|25|2.8
Sprats, fried|415|24.9
Sprats, raw|172|18.3
Spring greens, boiled|20|1.9
Spring greens, raw|33|3
Spring onions, bulbs and tops, raw|23|2
Spring onions, bulbs only, raw|35|0.9
Squash, acorn, baked|56|1.1
Squash, acorn, raw|40|0.8
Squash, butternut, baked|39|1.4
Squash, butternut, boiled|24|0.9
Squash, butternut, raw|36|1.1
Squash, spaghetti, baked|23|0.7
Squash, spaghetti, raw|26|0.6
Squid, dried|313|63.3
Squid, raw|81|15.4
Star fruit|32|0.5
Steak and kidney pudding (homemade)|210|10.7
Stew, Irish (homemade)|119|7.3
Stew, Irish, made with lean lamb (homemade)|107|7.6
Stew, beef (homemade)|105|11.9
Stew, beef, made with lean beef (homemade)|93|12.2
Stew, beef, with dumplings (homemade)|190|10.1
Stir-fry beef with green peppers and blackbean sauce, takeaway|103|10.5
Stock gel|163|6.7
Stock, chicken, ready made|12|2.3
Stout, Guinness|37|0.4
Strudel, fruit filled, frozen|241|2.7
Stuffing mix, dried, assorted flavours, made up|97|2.8
Stuffing mix, dried|338|9.9
Stuffing, sage and onion (homemade)|253|5.6
Suet, shredded|826|0
Suet, vegetable, reduced fat|718|2.5
Sugar apple|69|1.6
Sugar, Demerara|394|0.5
Sugar, brown|380|0.1
Sugar, icing|393|0
Sultanas|275|2.7
Sunflower seeds, toasted|602|20.5
Sunflower seeds|576|19.8
Sushi, tuna nigiri|170|8.4
Sushi, vegetable|148|3.4
Swede, boiled|26|0.7
Swede, raw|24|0.7
Sweet and sour chicken, takeaway|194|7.6
Sweet and sour pork (homemade)|176|12.7
Sweet and sour pork, battered, takeaway|240|7.8
Sweet potato and onion layer|124|3.4
Sweet potato, baked|115|1.6
Sweet potato, steamed|84|1.1
Sweet potato, wedges, flesh and skin, baked in rapeseed oil|139|2.9
Sweetbread, lamb, fried in corn oil|217|28.7
Sweetbread, lamb, raw|131|15.3
Sweetcorn, baby, boiled|31|2.2
Sweetcorn, baby, stir-fried in rapeseed oil|84.2|2.5
Sweetcorn, dried|251|13.4
Sweetcorn, kernels, boiled 'on the cob'|67|3.6
Sweetcorn, kernels, raw|60|3.4
Sweets, boiled|327|0
Sweets, sherbert|355|0.6
Swordfish, grilled|139|22.9
Swordfish, raw|109|18
Syrup, corn, dark|282|0
Syrup, golden|298|0.3
Szechuan prawns with vegetables, takeaway|83|7.8
Tabouleh|119|2.6
Tahini paste|607|18.5
Tamarillos, flesh and seeds|28|2
Tamarind leaves, fresh|115|5.8
Tamarind pulp|273|3.2
Tamarind|238|2.3
Tannia, raw|107|1.3
Tapioca, raw|359|0.4
Taramasalata|517|3.2
Taro leaves, raw|35|4.4
Taro leaves, steamed|19|2.4
Taro, baked|130|1.7
Taro, boiled|91|1.2
Taro, raw|106|1.4
Taro, steamed|99|1.3
Tarragon, dried, ground|295|22.8
Tarragon, fresh|49|3.4
Tart, bakewell (homemade)|454|6.9
Tart, custard, large (homemade)|275|5.8
Tart, mincemeat, one crust (homemade)|385|3.1
Tartare sauce|299|1.3
Tartlets, strawberry (homemade)|202|2.4
Tarts, bakewell, iced|411|3.1
Tarts, custard, individual|263|6.7
Tarts, jam (homemade)|382|3.4
Tarts, jam, wholemeal (homemade)|366|4.2
Tea, Chinese, leaves, infusion|1|0.1
Tea, herbal, infusion|1|0
Tea, infusion, average, with whole milk|8|0.4
Tempeh burgers, fried in vegetable oil|188|8.3
Tempeh|166|20.7
Thyme, dried, ground|276|9.1
Thyme, fresh|95|3
Tigernuts|403|4.3
Tilapia, raw|85|17.8
Tinda subji (homemade)|95|1.6
Tiramisu|244|4.2
Toad in the hole (homemade)|285|12
Toad in the hole, made with skimmed milk and reduced fat sausages (homemade)|175|13.6
Toffees, mixed|387|2.1
Tofu burger, baked|115|7.3
Tofu spread|208|4.4
Tofu, soya bean, steamed, fried|261|23.5
Tomato juice|14|0.8
Tomato puree|67|4.4
Tomato sauce (homemade)|89|2.2
Tomatoes, standard, fried in corn oil|89|0.8
Tomatoes, standard, fried in rapeseed oil|89|0.8
Tomatoes, standard, grilled, flesh and seeds only|17|0.6
Tomatoes, stuffed with rice|212|2.1
Tomatoes, stuffed with vegetables|95|1.7
Tongue, lamb, raw|193|15.3
Tongue, ox, meat only, pickled, raw|220|15.7
Tongue, ox, meat only, pickled, stewed|293|19.5
Tongue, ox, meat only, stewed|242|19.4
Tongue, sheep, meat only, stewed|289|18.2
Tonic water|22|0
Topic/Snickers and own brand equivalents|479|7.5
Tori ki subji (homemade)|108|1.9
Torte, fruit|258|3.8
Trail mix|432|9.1
Treacle tart (homemade)|380|3.8
Treacle, black|257|1.2
Trifle (homemade)|167|2.7
Trifle, fruit|164|2.6
Trifle, with Dream Topping|152|2.8
Tripe and onions, stewed (homemade)|93|8.4
Tripe, dressed, raw|33|7.1
Tripe, dressed, stewed in milk|100|14.8
Trout, brown, raw|112|19.4
Trout, brown, steamed|135|23.5
Trout, rainbow, baked|150|23.8
Trout, rainbow, raw|127|19.9
Truffles, mocha (homemade)|488|6.2
Truffles, rum (homemade)|529|6
Tuna, raw|107|25.2
Turbot, grilled|122|22.7
Turbot, raw|95|17.7
Turkey and pasta bake (homemade)|130|12
Turkey, dark meat, raw|104|20.4
Turkey, dark meat, roasted|177|29.4
Turkey, drumsticks, roasted, meat and skin|186|27.4
Turkey, drumsticks, roasted, meat only|162|27.5
Turkey, light meat, roasted|153|33.7
Turkey, meat, average, raw|105|22.6
Turkey, meat, average, roasted|166|31.2
Turkey, self-basting, light meat, roasted|163|31.7
Turkey, skin, dry, roasted|481|29.9
Turkey, skin, moist, roasted|372|21.6
Turkey, skin, raw|332|14
Turkey, stir-fried with vegetables (homemade)|82|11.1
Turkey, strips, stir-fried in corn oil|164|31
Turkey, thighs, diced, casseroled, meat only|181|28.3
Turkey, whole, raw|133|21.6
Turkey, whole, roasted, meat and skin|190|30.9
Turkish delight, with nuts (homemade)|348|4.1
Turkish delight, without nuts|295|0.6
Turnip tops, boiled|13|2.7
Turnip, boiled|12|0.6
Turnip, raw|23|0.9
Twiglets|393|12.3
Tzatziki|76|3.4
Urad dahl (homemade)|81|4.8
Veal, escalope, fried in corn oil|196|33.7
Veal, escalope, raw|106|22.7
Veal, mince, raw|144|20.3
Veal, mince, stewed|205|26.3
Vegeburger, grilled|161|16.6
Vegetable and cheese grill/burger, in crumbs, baked/grilled|240|7
Vegetable bake (homemade)|121|4.3
Vegetable stir fry mix, fried in corn oil|64|2
Vegetable stir fry mix, fried in rapeseed oil|64|2
Vegetable stir fry mix, fried in sunflower oil|64|2
Vegetables, mixed, cooked with onion, spice and tomatoes (homemade)|82|2.4
Vegetables, mixed, frozen, boiled|42|3.3
Vegetables, mixed, stir-fry type, frozen, fried in rapeseed oil|64|2
Vegetables, stir-fried, takeaway|52|1.8
Venison in red wine and port (homemade)|88|9.7
Venison, meat only, raw|103|22.2
Venison, roast|165|35.6
Vermouth, dry|109|0.1
Vine leaves, stuffed with rice|263|2.6
Vinegar|22|0.4
Wafers, plain ice cream wafers, not filled|368|10.5
Waffles (homemade)|335|9
Water chestnuts, raw|46|1.4
Water, distilled|0|0
Welsh cakes (homemade)|432|5.5
Welsh cheesecakes (homemade)|420|5.3
Welsh rarebit (homemade)|398|13.9
Welsh rarebit, wholemeal (homemade)|387|14.4
Wheat, bulgur, raw|352|10.6
Wheatgerm|352|27.3
Whelks, boiled|89|19.5
White fish, dried, salted|148|34.5
White sauce, savoury, made with semi-skimmed milk (homemade)|131|4.4
White sauce, savoury, made with skimmed milk (homemade)|118|4.5
White sauce, savoury, made with whole milk (homemade)|158|4.4
White sauce, sweet, made with semi-skimmed milk (homemade)|146|4
White sauce, sweet, made with skimmed milk (homemade)|134|4.1
White sauce, sweet, made with whole milk (homemade)|163|4
Whitebait, in flour, fried|525|19.5
Whitecurrants, raw|26|1.3
Whitecurrants, stewed with sugar|57|1
Whitecurrants, stewed without sugar|22|1.1
Whiting, in crumbs, fried in blended oil|191|18.1
Whiting, in crumbs, fried in dripping|191|18.1
Whiting, in crumbs, fried in sunflower oil|191|18.1
Whiting, raw|81|18.7
Whiting, steamed|92|20.9
Wiener schnitzel (homemade)|213|21.2
Wine, mulled wine (homemade)|155|0.3
Wine, rose, medium|79|0.1
Wine, white, medium|75|0.1
Wine, white, sparkling|84|0.3
Wine, white, sweet|94|0.2
Winkles, boiled|72|15.4
Worcestershire sauce|113|1.4
Yam, baked|153|2.1
Yam, boiled|118|1.6
Yam, raw|114|1.5
Yam, steamed|114|1.5
Yeast extract|180|40.7
Yeast, bakers, compressed|53|11.4
Yeast, dried|169|35.6
Yogurt, Greek style, fruit|137|4.8
Yogurt, low fat, hazelnut|91|4.4
Yogurt, low fat, plain|57|4.8
Yogurt, low fat, toffee|91|3.8
Yogurt, soya, non-dairy alternative to yogurt, fruit, fortified|72|3.3
Yogurt, whole milk, fruit|109|4
Yogurt, whole milk, twin pot, not fruit|148|4.2
Yogurt, whole milk, twin pot, thick and creamy with fruit|106|4.1
Yorkshire pudding, made with semi-skimmed milk (homemade)|197|6.7
Yorkshire pudding, made with skimmed milk (homemade)|190|6.8
Yorkshire pudding, made with whole milk|211|6.7`};
