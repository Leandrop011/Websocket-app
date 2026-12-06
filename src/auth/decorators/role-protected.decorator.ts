import { SetMetadata } from "@nestjs/common";

import { ValidRolesEnum } from "../interfaces/valid-roles.enum";

export const META_ROLES = 'roles';

// ! DECORADOR QUE ESTABLECE EN LA METADATA LOS ROLES QUE SE RECIVE
export const RoleProtected = (...args: ValidRolesEnum[]) => {
    return SetMetadata(META_ROLES, args)
}
