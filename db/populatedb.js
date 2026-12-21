import { Client } from "pg";

const SQL = `
    CREATE TABLE IF NOT EXISTS categories (
        id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
        name VARCHAR(255) NOT NULL UNIQUE,
        description TEXT
    );

    CREATE TABLE IF NOT EXISTS items (
        id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
        name VARCHAR(255) NOT NULL,
        description TEXT,
        category_id INTEGER REFERENCES categories(id) ON DELETE RESTRICT NOT NULL,
        brand VARCHAR(255),
        color VARCHAR(255),
        size NUMERIC(4, 1),
        price NUMERIC(10, 2),
        stock INTEGER
    );

    ALTER TABLE items
    DROP COLUMN IF EXISTS image_url;

    INSERT INTO categories (name, description)
    VALUES
        ('Lifestyle', 'Everyday sneakers designed for comfort, street style, and daily wear.'),
        ('Running', 'Shoes designed for running and athletic performances.'),
        ('Basketball', 'Shoes designed for basketball, impact cushioning, ankle stability, and court performance.'),
        ('Skateboarding', 'Shoes designed for skateboarding and durability.'),
        ('Boots', 'Heavy-duty and casual boots designed for durability, all-weather grip, and elevated ankle support.'),
        ('Smart-Casual', 'Refined shoes designed for business casual offices or evening outings.')
        ON CONFLICT (name) DO NOTHING;

    INSERT INTO items
        (name, description, category_id, brand, color, size, price, stock)
    VALUES
        (
            'Air Force 1', 'Classic Nike low-top sneaker.',
            (SELECT id FROM categories WHERE name = 'Lifestyle'),
            'Nike',
            'White',
            11,
            115.00,
            25
        ),
        (
            '9060', 'A chunky, Y2K-inspired lifestyle sneaker.',
            (SELECT id FROM categories WHERE name = 'Lifestyle'),
            'New Balance',
            'Gray',
            11.5,
            120.00,
            12
        ),
        (
            'GEL-NIMBUS 10.1', 'Late-2000s retro runner featuring an asymmetric open-mesh upper, dual-layer EVA foam, and GEL cushioning.',
            (SELECT id FROM categories WHERE name = 'Lifestyle'),
            'ASICS',
            'White',
            10,
            160.00,
            18
        ),
        (
            'GEL-NIMBUS 29', 'Max-cushion neutral road running shoe featuring FF LUXE PLUS foam, PureGEL heel cushioning, and an engineered mesh upper.',
            (SELECT id FROM categories WHERE name = 'Running'),
            'ASICS',
            'Black',
            10,
            170.00,
            10
        ),
        (
            'Clifton 9', 'Lightweight neutral road running shoe featuring a plush compression-molded EVA midsole, 5mm drop, early-stage Meta-Rocker, and engineered knit upper.',
            (SELECT id FROM categories WHERE name = 'Running'),
            'HOKA',
            'Yellow',
            9,
            145.00,
            11
        ),
        (
            'PG7', 'Budget-friendly max-cushion road running shoe with a soft PG7 foam midsole, wide toe box, and breathable mesh upper.',
            (SELECT id FROM categories WHERE name = 'Running'),
            'ANTA',
            'Green',
            12,
            70.00,
            14
        ),
        (
            'AE 1', 'Anthony Edwards signature basketball shoe featuring a honeycomb TPU support cage, BOOST and Lightstrike cushioning, and herringbone traction.',
            (SELECT id FROM categories WHERE name = 'Basketball'),
            'adidas',
            'Blue',
            11.5,
            120.00,
            7
        ),
        (
            'Maxey V1', 'Tyrese Maxey signature basketball shoe inspired by the 9060, featuring FuelCell cushioning, QUIXRAIL lateral stability, and a TPU shank.',
            (SELECT id FROM categories WHERE name = 'Basketball'),
            'New Balance',
            'Black',
            11.5,
            130.00,
            5
        ),
        (
            'Lebron 15', 'LeBron James signature basketball shoe featuring a sculpted BattleKnit upper, Flywire cables, and articulated Max Air and Zoom Air cushioning.',
            (SELECT id FROM categories WHERE name = 'Basketball'),
            'Nike',
            'White',
            12,
            180.00,
            5
        ),
        (
            'Skate Old Skool', 'Iconic low-top skate shoe with suede and canvas uppers, DURACAP underlays, PopCush insole, and vulcanized SickStick waffle outsole.',
            (SELECT id FROM categories WHERE name = 'Skateboarding'),
            'Vans',
            'Black',
            9,
            75.00,
            23
        ),
        (
            'SB Dunk Low Pro', 'Padded street-skate cupsole sneaker with suede overlays, puffy tongue, and Zoom Air heel cushioning for impact protection.',
            (SELECT id FROM categories WHERE name = 'Skateboarding'),
            'Nike',
            'Pink',
            10.5,
            115.00,
            29
        ),
        (
            'Numeric 440 V2', '70s-inspired cupsole skate shoe with a double-layered suede and mesh upper, ABZORB heel cushioning, and an NDurance rubber outsole.',
            (SELECT id FROM categories WHERE name = 'Skateboarding'),
            'New Balance',
            'Black',
            10,
            85.00,
            19
        ),
        (
            '6-Inch Classic Waterproof Boot', 'Waterproof seam-sealed nubuck leather boot with 400g PrimaLoft insulation, recycled ReBOTL fabric lining, EVA footbed, and rubber lug outsole.',
            (SELECT id FROM categories WHERE name = 'Boots'),
            'Timberland',
            'Wheat',
            11,
            180.00,
            6
        ),
        (
            'PRO Direct Attach 6-Inch Waterproof Insulated Steel-Toe Work Boot', 'Jobsite work boot featuring a seam-sealed waterproof leather upper, asymmetrical steel safety toe, 200g insulation, EH protection, and slip-resistant lug outsole.',
            (SELECT id FROM categories WHERE name = 'Boots'),
            'Timberland',
            'Wheat',
            10,
            180.00,
            17
        ),
        (
            'President', 'Plain-toe Goodyear-welted lace-up boot crafted with full-grain leather, glove-leather lining, cork-bed midsole, and studded rubber outsole.',
            (SELECT id FROM categories WHERE name = 'Boots'),
            'Thursday Boot Company',
            'Brown',
            10,
            199.00,
            18
        ),
        (
            'Lincoln', 'Slim-profile penny loafer handcrafted with full-grain leather, glove-leather lining, Blake stitch construction, and shock-absorbing insoles.',
            (SELECT id FROM categories WHERE name = 'Smart-Casual'),
            'Thursday Boot Company',
            'Rich Mahogany',
            9,
            188.00,
            11
        ),
        (
            'Adrian Yellow Stitch Leather Tassel Loafer', 'Smooth leather slip-on loafer featuring double tassels, kiltie fringe, signature yellow Goodyear welt stitching, and an air-cushioned sole.',
            (SELECT id FROM categories WHERE name = 'Smart-Casual'),
            'Dr. Martens',
            'Black',
            9.5,
            160.00,
            5
        ),
        (
            'Reid Sneaker', 'Minimalist low-top leather sneaker handcrafted from full-grain calfskin with a vachetta leather lining and rubber cupsole.',
            (SELECT id FROM categories WHERE name = 'Smart-Casual'),
            'Beckett Simonon',
            'White',
            10.5,
            169.00,
            17
        );
`;

async function main() {
    const client = new Client({
        connectionString: process.env.DATABASE_URL
    });

    try{
        await client.connect();
        await client.query(SQL);
        console.log("Database populated successfully.");
    } catch (error) {
        console.log("Database error: ", error);
    } finally {
        await client.end();
    }
}

main();