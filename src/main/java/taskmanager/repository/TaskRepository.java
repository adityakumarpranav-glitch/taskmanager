package taskmanager.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import taskmanager.model.Task;

public interface TaskRepository extends MongoRepository<Task, String> {

}