
launch.be:
	docker-compose up --build  backend

launch.fe:
	docker-compose up --build  frontend

test.be:	
	docker-compose up --build  backend-tests

test.fe:	
	docker-compose up --build frontend-tests