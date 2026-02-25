import Router from 'express'
import {addNewProperty, getProperties , getAllProperties, deleteAllProperty, deleteProperty, updateProperty} from '../controllers/property.controller.js'
import {verifyJWT} from '../middlewares/auth.middleware.js'
import {upload} from '../middlewares/multer.middleware.js'

const router = Router()

router.route('/add-new-property').post(
    verifyJWT,
    upload.fields([
        {
            name: "propertyImages",
        }
    ]),
    addNewProperty
)

router.route('/fetch-properties').get(verifyJWT, getProperties)

router.route('/fetch-all-properties').get(getAllProperties)

router.route('/delete-property').post(verifyJWT, deleteProperty)

router.route('/delete-all-property').post(verifyJWT, deleteAllProperty)

router.route('/update-property/:id').put(
    verifyJWT, 
    upload.fields([
        {
            name: "propertyImages",
        }
    ]),
    updateProperty)

export default router;