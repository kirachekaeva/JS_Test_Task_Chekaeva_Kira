import http from './http';
import type { Group } from './UserService';

class GroupService {
  static list() {
    return http.get<Group[]>('/groups').then(res => res.data);
  }
}

export default GroupService;