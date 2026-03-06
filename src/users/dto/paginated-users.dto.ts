import { UserResponseDto } from './user-response.dto';

export class PaginatedUsersDto {
  total: number;
  page: number;
  pageSize: number;
  data: UserResponseDto[];

  constructor(
    total: number,
    page: number,
    pageSize: number,
    data: UserResponseDto[],
  ) {
    this.total = total;
    this.page = page;
    this.pageSize = pageSize;
    this.data = data;
  }
}
