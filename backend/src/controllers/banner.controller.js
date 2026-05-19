import redis from "../config/redis.js";
import { REDIS_KEYS } from "../constants/redisKeys.js";
import { validateBanner } from "../utils/validateBanner.js";


export async function createBanner(req, res) {

    try {

        const error = validateBanner(req.body);

        if (error) {
            return res.status(400).json({ error });
        }

        const { message, type = 'info', ttl } = req.body;

        const bannerData = {
            message,
            type,
            active: true,
            createdAt: new Date().toISOString()
        };

        if (ttl) {
            await redis.set(
                REDIS_KEYS.BANNER,
                JSON.stringify(bannerData),
                'EX',
                Number(ttl)
            );
        }

        else {
            await redis.set(REDIS_KEYS.BANNER, JSON.stringify(bannerData));
        }

        return res.status(201)
            .json({
                message: 'Banner created successfully',
                banner: bannerData
            });

    }
    catch (error) {
        return res.status(500)
            .json({ error: 'Failed to create banner.' });
    }

}


export async function getBanner(req, res) {
    try {

        const banner = await redis.get(REDIS_KEYS.BANNER);

        if (!banner) {
            return res.status(404)
                .json({ error: 'No active banner found.' });
        }

        return res.status(200)
            .json({ success: true, data: JSON.parse(banner) });

    } catch (error) {
        return res.status(500)
            .json({ error: 'Failed to get banner.' });
    }
}


export async function deleteBanner(req, res) {
    try {

        await redis.del(REDIS_KEYS.BANNER);

        return res.status(200)
            .json({
                message: 'Banner deleted successfully.'
            });

    } catch (error) {
        return res.status(500)
            .json({ error: 'Failed to delete banner.' });
    }
}


export async function bannerStatus(req, res) {
    try {

        const exists = await redis.exists(REDIS_KEYS.BANNER);

        return res.status(200)
            .json({
                success: true,
                exists: Boolean(exists)
            })

    } catch (error) {
        return res.status(500)
            .json({ error: 'Failed to check banner status.' });
    }
}