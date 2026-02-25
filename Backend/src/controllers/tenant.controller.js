import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponses } from "../utils/ApiResponses.js";
import { Room } from "../models/room.model.js";
import { User } from "../models/user.model.js";

const getTenantRoomDetails = asyncHandler(async (req, res) => {
    const tenantId = req.user._id;
    // console.log(tenantId)
    const room = await Room.findOne(
        { tenantId: tenantId._id },
        { _id: 1, property_id: 1, bills: 1 }
    )

    const roomId = room._id;

    const roomAllDetails = await Room.findOne(roomId)
    .populate("property_id")
    .populate("bills")
    .lean()

    // console.log("Room id from tenant controler", roomId)

    if (!room) {
        throw new ApiError(404, "No room found for this tenant");
    }

    return res.status(200).json(
        new ApiResponses(
            200,
            {
                roomId,
                propertyId: room.property_id,
                room: roomAllDetails
            },
            "Room details fetched successfully"
        )
    );
});

export {
    getTenantRoomDetails
};