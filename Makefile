
test.be:	
	docker-compose up --build  backend-tests

test.fe:	
	docker-compose up --build frontend-tests